<template>
  <div>
    <div>switch language</div>
    <select v-model="language" name="select">
      <option
        v-for="item in locales"
        :key="typeof item === 'object' ? item.code : item"
        :value="typeof item === 'object' ? item.code : item"
      >
        {{ item.name }}
      </option>
    </select>
  </div>
</template>

<script lang="ts" setup>
const { locales, locale, setLocale } = useI18n();

const language = computed({
  get: () => locale.value,
  set: (value) => {
    setLocale(value);
  },
});
</script>

<style></style>
