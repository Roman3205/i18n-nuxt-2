<template>
  <div>
    <h1>{{ $t("about_title") }}</h1>
    <NuxtLink :to="localPath('/page')">{{ $t("home_btn") }}</NuxtLink>
  </div>
</template>

<script lang="ts" setup>
const localPath = useLocalePath();
</script>

<style></style>
