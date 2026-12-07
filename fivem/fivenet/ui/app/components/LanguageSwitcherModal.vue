<script lang="ts" setup>
import type { LocaleObject } from '@nuxtjs/i18n';
import { setNuiLocale } from '../composables/nui';

const open = defineModel<boolean>('open', { default: false });

const { locale, locales, setLocale, t } = useI18n();

const languages = computed(() => locales.value.filter((language): language is LocaleObject => typeof language !== 'string'));

async function switchLanguage(language: LocaleObject): Promise<void> {
    if (locale.value === language.code) return;

    try {
        await setNuiLocale(language.code);
    } catch {
        // The NUI callback is unavailable when running the frontend outside FiveM.
    }

    await setLocale(language.code);
    open.value = false;
}
</script>

<template>
    <UModal v-model:open="open" :title="t('languageSwitcher.title')" :ui="{ content: 'w-full max-w-xl' }">
        <template #content>
            <UCard>
                <template #header>
                    <div class="flex items-center justify-between">
                        <h3 class="text-2xl leading-6 font-semibold text-neutral-900 dark:text-white">
                            {{ t('languageSwitcher.title') }}
                        </h3>

                        <UButton color="white" variant="ghost" icon="i-mdi-window-close" class="-my-1" @click="open = false" />
                    </div>
                </template>

                <UPageGrid>
                    <UPageCard
                        v-for="language in languages"
                        :key="language.code"
                        :title="language.name"
                        :icon="language.icon ?? 'i-mdi-question'"
                        :highlight="locale === language.code"
                        :ui="{ leadingIcon: 'size-12' }"
                        @click="switchLanguage(language)"
                    />
                </UPageGrid>

                <template #footer>
                    <UButton color="neutral" block :label="t('tokenManagement.close')" @click="open = false" />
                </template>
            </UCard>
        </template>
    </UModal>
</template>
