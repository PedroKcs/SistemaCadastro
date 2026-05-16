<template>
  <div>
    <slot />
    <ClientOnly>
      <Toast />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import Toast from '~/components/Toast.vue'
</script>
