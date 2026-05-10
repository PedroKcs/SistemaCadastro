<template>
  <div class="flex flex-col min-h-screen bg-background-default">
    <Header />
    <main class="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
      <slot />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from '~/components/Header.vue'
import Footer from '~/components/Footer.vue'
</script>
