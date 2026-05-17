<template>
  <button
    @click="goBack"
    class="group relative inline-flex items-center gap-2 text-text-secondary hover:text-primary-500 transition-colors duration-300"
  >
    <div class="relative w-8 h-8">
      <!-- Seta base (outline branco/cinza) -->
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="32" 
        height="32" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
        class="absolute inset-0"
      >
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
      
      <!-- Seta animada (preenchimento) -->
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="32" 
        height="32" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
        class="absolute inset-0 arrow-fill"
      >
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
    </div>
    
    <span class="text-sm font-medium">Voltar</span>
  </button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.back()
}
</script>

<style scoped>
.arrow-fill {
  stroke: var(--primary-color, #1E88E5);
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  transition: stroke-dashoffset 0.6s ease-in-out;
}

.group:hover .arrow-fill {
  stroke-dashoffset: 0;
}

.group:not(:hover) .arrow-fill {
  stroke-dashoffset: 100;
  transition: stroke-dashoffset 0s;
}
</style>
