<template>
  <div class="text-center py-8">
    <p class="text-text-secondary">{{ message }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  message?: string
}

withDefaults(defineProps<Props>(), {
  message: 'Nenhum dado encontrado.',
})
</script>
