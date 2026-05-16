<template>
  <div class="bg-error-50 border-l-4 border-error-500 p-4 rounded mb-6">
    <p class="text-error-700 font-medium">{{ message }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  message: string
}

defineProps<Props>()
</script>
