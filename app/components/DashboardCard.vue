<template>
  <NuxtLink
    :to="to"
    class="group bg-surface-light rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 flex flex-col items-center justify-center gap-4 border-2 border-transparent hover:border-primary-500 hover:scale-105"
  >
    <div class="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center text-white group-hover:bg-primary-600 transition-colors">
      <slot name="icon">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="40" 
          height="40" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          stroke-width="2" 
          stroke-linecap="round" 
          stroke-linejoin="round"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      </slot>
    </div>
    
    <h3 class="text-2xl font-bold text-text-primary group-hover:text-primary-500 transition-colors">
      {{ title }}
    </h3>
    
    <p class="text-text-secondary text-center">
      {{ description }}
    </p>
  </NuxtLink>
</template>

<script setup lang="ts">
interface Props {
  title: string
  description: string
  to: string
}

defineProps<Props>()
</script>
