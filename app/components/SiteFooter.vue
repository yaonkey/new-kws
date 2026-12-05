<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const socialLinks = [
  { key: 'vk', href: 'https://vk.com/kofworkshop' },
  { key: 'telegram', href: 'https://t.me/kofworkshop' },
  { key: 'instagram', href: 'https://instagram.com/kofworkshop' },
  { key: 'reddit', href: 'https://www.reddit.com/r/kofworkshop/' },
  { key: 'boosty', href: 'https://boosty.to/kofonkina' },
  { key: 'pinterest', href: 'https://www.pinterest.com/kofworkshop/' },
  { key: 'flowwow', href: 'https://flowwow.com/shop/kofworkshop/' },
  { key: 'twitch', href: 'https://twitch.tv/bakasempaides' },
  { key: 'pikabu', href: 'https://pikabu.ru/@megawhat' },
]
</script>

<template>
  <footer class="px-4 pb-6 sm:px-6">
    <div class="paper footer-card mx-auto w-full max-w-6xl px-5 py-5 text-sm">
      <img class="footer-mark" src="/images/brand-logo-wide.png" alt="Kofworkshop" width="1013" height="512">
      <div class="footer-copy">
        <p class="footer-brand">Kofworkshop</p>
        <p class="footer-legal">{{ t('footer.copyright') }}</p>
        <div class="footer-links">
          <NuxtLink :to="localePath('/products')" class="hover:text-circus-red">{{ t('nav.products') }}</NuxtLink>
          <NuxtLink :to="localePath('/socials')" class="hover:text-circus-red">{{ t('nav.socials') }}</NuxtLink>
        </div>
      </div>
      <div class="footer-socials">
        <a
          v-for="link in socialLinks"
          :key="link.key"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-full border border-[#898989] px-3 py-1 text-xs hover:border-circus-red"
        >
          {{ t(`social.${link.key}`) }}
        </a>
      </div>
    </div>
  </footer>
</template>
