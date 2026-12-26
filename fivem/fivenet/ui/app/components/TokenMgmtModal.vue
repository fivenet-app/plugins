<script lang="ts" setup>
import { copyToClipboard } from '../utils/clipboard';
import { useTabletStore } from '../stores/tablet';
import FiveNetLogo from './FiveNetLogo.vue';
import LanguageSwitcherModal from './LanguageSwitcherModal.vue';
import { fetchNUI, getParentResourceName, openURLInWindow } from '../composables/nui';

type TokenMgmtOverlayResult = 'dismiss' | 'registration' | 'resetPassword';

const open = defineModel<boolean>('open', { default: false });
const emit = defineEmits<{
    close: [result: TokenMgmtOverlayResult];
}>();

const tabletStore = useTabletStore();
const { t } = useI18n();
const { registrationToken, username, baseUrl } = storeToRefs(tabletStore);

const { isTabletOpen } = useTablet();
const closeResult = ref<TokenMgmtOverlayResult>('dismiss');

watch(open, async () => {
    if (open.value === false) {
        emit('close', closeResult.value);
        closeResult.value = 'dismiss';

        await fetchNUI('exit', {});
    } else {
        closeResult.value = 'dismiss';
        isTabletOpen.value = false;
    }
});

const loading = ref(false);
const languageModalOpen = ref(false);

async function resetPassword(): Promise<void> {
    loading.value = true;
    await fetchNUI('resetPassword', { ok: true }).finally(() => useTimeoutFn(() => (loading.value = false), 600));
}

async function openResetPassword(): Promise<void> {
    closeResult.value = 'resetPassword';
    open.value = false;
    const query = new URLSearchParams({
        tab: 'forgotPassword',
        registrationToken: registrationToken.value,
        nui: getParentResourceName(),
    });
    tabletStore.setPath(`/auth/login?${query}#`);
    tabletStore.reload();
    isTabletOpen.value = true;
}

async function openRegistration(): Promise<void> {
    closeResult.value = 'registration';
    open.value = false;
    const query = new URLSearchParams({ registrationToken: registrationToken.value, nui: getParentResourceName() });
    tabletStore.setPath(`/auth/registration?${query}#`);
    tabletStore.reload();
    isTabletOpen.value = true;
}
</script>

<template>
    <UModal v-model:open="open" :overlay="false" :close="false" :ui="{ content: 'w-full max-w-xl' }">
        <template #content>
            <UCard>
                <template #header>
                    <div class="flex items-center justify-between">
                        <FiveNetLogo class="h-5 w-5" />

                        <h3 class="text-2xl leading-6 font-semibold text-neutral-900 dark:text-white">
                            {{ username ? t('tokenManagement.managementTitle') : t('tokenManagement.registrationTitle') }}
                        </h3>

                        <UButton color="white" variant="ghost" icon="i-mdi-window-close" class="-my-1" @click="open = false" />
                    </div>
                </template>

                <UContainer class="flex flex-col gap-y-2">
                    <UFormField v-if="username" :label="t('tokenManagement.username')">
                        <div class="inline-flex w-full justify-center gap-2">
                            <div class="inline-flex gap-1.5">
                                <UInput
                                    disabled
                                    :model-value="username"
                                    block
                                    size="xl"
                                    class="flex-1"
                                    :ui="{ base: 'text-center text-white font-semibold' }"
                                />
                            </div>

                            <UButton
                                icon="i-mdi-clipboard-plus"
                                color="neutral"
                                size="xl"
                                :label="t('tokenManagement.copy')"
                                class="flex-1"
                                @click="copyToClipboard(username)"
                            />
                        </div>
                    </UFormField>

                    <UFormField v-if="registrationToken" :label="t('tokenManagement.registrationToken')">
                        <div class="inline-flex w-full justify-center gap-2">
                            <div class="inline-flex gap-1.5">
                                <UPinInput
                                    :model-value="registrationToken.split('').map(Number)"
                                    disabled
                                    type="number"
                                    :length="6"
                                    :separator="3"
                                    size="xl"
                                />
                            </div>

                            <UButton
                                icon="i-mdi-clipboard-plus"
                                color="neutral"
                                size="xl"
                                :label="t('tokenManagement.copy')"
                                class="flex-1"
                                @click="copyToClipboard(registrationToken)"
                            />
                        </div>
                    </UFormField>

                    <UAlert
                        icon="i-mdi-information"
                        :description="
                            username
                                ? registrationToken
                                    ? t('tokenManagement.resetDescription')
                                    : t('tokenManagement.createdDescription')
                                : t('tokenManagement.registrationDescription')
                        "
                    />

                    <UButton
                        v-if="username && registrationToken"
                        color="warning"
                        block
                        icon="i-mdi-lock-question"
                        :label="t('tokenManagement.resetPassword')"
                        :loading="loading"
                        size="md"
                        @click="openResetPassword"
                    />
                    <UButton
                        v-else-if="username"
                        icon="i-mdi-lock-question"
                        color="warning"
                        :disabled="!!registrationToken"
                        block
                        :label="t('tokenManagement.forgotPassword')"
                        :loading="loading"
                        size="md"
                        @click="resetPassword"
                    />
                    <UButton
                        v-else
                        block
                        color="success"
                        icon="i-mdi-user-add"
                        :label="t('tokenManagement.createAccount')"
                        size="md"
                        @click="openRegistration()"
                    />

                    <UButton
                        v-if="baseUrl"
                        trailing-icon="i-mdi-link-variant"
                        block
                        variant="outline"
                        size="sm"
                        class="flex-1"
                        :ui="{ base: 'text-center text-white font-semibold' }"
                        @click="openURLInWindow(baseUrl)"
                    >
                        <span>{{ t('tokenManagement.url') }}</span>
                        <span class="font-mono">{{ baseUrl }}</span>
                    </UButton>
                </UContainer>

                <template #footer>
                    <UFieldGroup class="inline-flex w-full">
                        <UButton
                            color="neutral"
                            block
                            class="flex-1"
                            :label="t('tokenManagement.close')"
                            @click="open = false"
                        />

                        <UTooltip :text="t('tokenManagement.language')">
                            <UButton
                                color="neutral"
                                icon="i-mdi-translate"
                                variant="outline"
                                @click="languageModalOpen = true"
                            />
                        </UTooltip>
                    </UFieldGroup>
                </template>

                <LanguageSwitcherModal v-model:open="languageModalOpen" />
            </UCard>
        </template>
    </UModal>
</template>
