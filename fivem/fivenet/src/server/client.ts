import { SyncServiceClient } from '@fivenet-app/gen/services/sync/sync.client';
import { ChannelCredentials } from '@grpc/grpc-js';
import { GrpcTransport } from '@protobuf-ts/grpc-transport';
import { Logger, type LogLevel } from './logger';

let transport: GrpcTransport | undefined;
export let syncClient: SyncServiceClient | undefined;
let abort: AbortController | undefined;

async function SetupClient(host: string, token: string, insecure: boolean, logLevel?: LogLevel): Promise<void> {
    abort = new AbortController();

    Logger.setLevel(logLevel);

    // Enable gRPC trace level log (via env var) if debug is enabled
    if (Logger.isDebugEnabled()) process.env.GRPC_NODE_TRACE = 'all';

    Logger.debug('Setting up GRPC client for FiveNet Sync API', host);
    transport = new GrpcTransport({
        host: host,
        channelCredentials: insecure ? ChannelCredentials.createInsecure() : ChannelCredentials.createSsl(),
        clientOptions: {
            'grpc.primary_user_agent': `fivenet/${GetResourceMetadata(GetCurrentResourceName(), 'version', 0)} node-js/${process.versions.node}`,
        },
        meta: {
            authorization: `Bearer ${token}`,
        },
        abort: abort.signal,
        timeout: 10000,
    });

    syncClient = new SyncServiceClient(transport);
}
exports('SetupClient', SetupClient);

on('onResourceStop', async (resourceName: string) => {
    if (resourceName !== GetCurrentResourceName()) return;

    if (abort) {
        abort.abort('Resource stopped');
    }
    if (transport) {
        transport.close();
        transport = undefined;
    }

    syncClient = undefined;

    Logger.info(`${resourceName} stopped.`);
});
