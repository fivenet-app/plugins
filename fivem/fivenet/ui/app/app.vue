<script lang="ts" setup>
import Tablet from './components/Tablet.vue';
import { useTablet } from './composables/useTablet';
import { useTabletStore } from './stores/tablet';
import { getLocale, onFocusHandler, onNUIMessage, onTextInputPointerDownHandler, type NUIMessage } from './composables/nui';

const { setLocale } = useI18n();
type LocaleCode = Parameters<typeof setLocale>[0];

function applyLocale(locale: string): Promise<void> {
    const localeCode: LocaleCode = locale === 'de' ? 'de' : 'en';
    return setLocale(localeCode);
}

const handleNUIMessage = (event: MessageEvent<NUIMessage>): void => {
    void onNUIMessage(event, applyLocale);
};

onMounted(async () => {
    if (!import.meta.client) return;

    // NUI message handling
    window.addEventListener('message', handleNUIMessage);
    window.addEventListener('focusin', onFocusHandler, true);
    window.addEventListener('focusout', onFocusHandler, true);
    window.addEventListener('pointerdown', onTextInputPointerDownHandler, true);
});

onBeforeUnmount(async () => {
    if (!import.meta.client) return;

    // NUI message handling
    window.removeEventListener('message', handleNUIMessage);
    window.removeEventListener('focusin', onFocusHandler, true);
    window.removeEventListener('focusout', onFocusHandler, true);
    window.removeEventListener('pointerdown', onTextInputPointerDownHandler, true);
});

onMounted(async () => {
    try {
        const response = await getLocale();
        await applyLocale(response.locale);
    } catch {
        // The NUI callback is unavailable when running the frontend outside FiveM.
        await applyLocale('en');
    }
});

const { isTabletOpen } = useTablet();

const tabletStore = useTabletStore();

onKeyStroke('Escape', (e) => {
    if (!isTabletOpen.value) return;

    e.preventDefault();
    isTabletOpen.value = false;
});

const devMode = import.meta.dev;
const demoUrl = ref('https://demo.fivenet.app');
if (devMode) {
    tabletStore.setBaseUrl(demoUrl.value);
}

function openDemoAccount(username: string, token: string): void {
    handleNUIMessage(
        new MessageEvent<NUIMessage>('message', {
            data: { type: 'token', webUrl: demoUrl.value, data: { username, token } },
        }),
    );
}

function openDemoTablet(): void {
    tabletStore.setBaseUrl(demoUrl.value);
    isTabletOpen.value = true;
}

onBeforeMount(() => tabletStore.setTabletColors());
</script>

<template>
    <div>
        <UApp>
            <NuxtRouteAnnouncer />

            <Tablet v-model="isTabletOpen" />

            <NuxtPage />

            <div v-if="devMode" class="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
                <UFieldGroup>
                    <UInput v-model="demoUrl" aria-label="FiveNet URL" placeholder="FiveNet URL" class="w-72" />
                    <UButton label="Tablet" icon="i-mdi-tablet" @click="openDemoTablet" />
                </UFieldGroup>
                <UFieldGroup>
                    <UButton label="New account" @click="openDemoAccount('', '123456')" />
                    <UButton label="Existing account" @click="openDemoAccount('demo.user', '')" />
                    <UButton label="Reset token ready" @click="openDemoAccount('demo.user', '123456')" />
                </UFieldGroup>
                <span class="text-xs text-neutral-400"
                    >Browser demo: token 123456 is simulated and cannot be used to submit forms.</span
                >
            </div>
        </UApp>
    </div>
</template>
