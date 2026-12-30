<script setup lang="ts">
const head = useLocaleHead({ seo: true })
const routeBaseName = useRouteBaseName()
const route = useRoute()

// Članak vodiča, stranica pitanja i grad u kalendaru sami postavljaju canonical i hreflang
// (useSetI18nParams u pages/vodic/[slug].vue i pages/pitanja/[slug].vue),
// jer samo oni znaju svoju adresu na drugim jezicima.
// Ovdje bi se ti linkovi izračunali prije njega, s bosanskim slugom na
// svakom jeziku — i ostali bi u glavi uz njegove.
const ownsSeoLinks = computed(() => ['vodic-slug', 'pitanja-slug', 'ramazan-grad'].includes(String(routeBaseName(route))))

useHead(() => ({
  htmlAttrs: {
    lang: head.value.htmlAttrs?.lang,
    dir: head.value.htmlAttrs?.dir,
  },
  link: ownsSeoLinks.value ? [] : withEnglishXDefault(head.value.link ?? []),
  meta: head.value.meta ?? [],
}))
</script>

<template>
  <NuxtPage />
  <ConsentBar />
</template>
