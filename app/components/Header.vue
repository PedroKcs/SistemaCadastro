<template>
  <header class="bg-primary-500 text-white shadow-lg">
    <nav class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
      <div class="text-2xl font-bold">
        CadastroSistema
      </div>
      <ul class="flex gap-6 items-center">
        <li>
          <NuxtLink to="/" class="hover:text-primary-100 transition-colors">
            Home
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/NovoCadastro" class="hover:text-primary-100 transition-colors">
            Novo Cadastro
          </NuxtLink>
        </li>
        <li>
          <button
            @click="handleLogout"
            class="hover:text-primary-100 transition-colors bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-lg"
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
