<template>
  <header class="bg-secondary-900 text-white shadow-lg">
    <nav class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center text-3xl font-bold leading-none">
          Α
        </div>
        <span class="text-2xl font-bold">Sistema Cadastro</span>
      </div>
      <ul class="flex gap-6 items-center">
        <li>
          <NuxtLink to="/" class="hover:text-secondary-300 transition-colors">
            Home
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/NovoCadastro" class="hover:text-secondary-300 transition-colors">
            Novo Cadastro
          </NuxtLink>
        </li>
        <li>
          <button
            @click="handleLogout"
            class="hover:text-secondary-300 transition-colors bg-primary-500 hover:bg-primary-600 px-4 py-2 rounded-lg"
          >
            Sair
          </button>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const { logout } = useAuth()

const handleLogout = async () => {
  await logout()
  await navigateTo('/login')
}
</script>
