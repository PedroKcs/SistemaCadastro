<template>
  <div class="flex items-center justify-center min-h-screen bg-background-default">
    <LoginForm />
  </div>
</template>

<script setup lang="ts">
import LoginForm from '~/components/LoginForm.vue'

definePageMeta({
  layout: 'blank',
  middleware: 'auth',
})
</script>
