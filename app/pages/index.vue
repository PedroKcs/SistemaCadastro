<template>
  <div class="min-h-[calc(100vh-200px)] p-8">
    <div class="max-w-7xl mx-auto">
      <h1 class="text-5xl font-bold text-text-primary mb-4">Dashboard</h1>
      <p class="text-xl text-text-secondary mb-12">Bem-vindo ao Sistema de Cadastro</p>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <DashboardCard
          title="Funcionários"
          description="Gerenciar lista de funcionários"
          to="/funcionarios"
        >
          <template #icon>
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
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </template>
        </DashboardCard>

        <DashboardCard
          title="Novo Cadastro"
          description="Adicionar novo funcionário"
          to="/NovoCadastro"
        >
          <template #icon>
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
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="8.5" cy="7" r="4"></circle>
              <line x1="20" y1="8" x2="20" y2="14"></line>
              <line x1="23" y1="11" x2="17" y2="11"></line>
            </svg>
          </template>
        </DashboardCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import DashboardCard from '~/components/DashboardCard.vue'

definePageMeta({
  layout: 'default',
})
</script>
