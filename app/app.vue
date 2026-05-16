<template>
  <div>
    <div v-if="authChecking" class="min-h-screen flex items-center justify-center bg-background-default">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
        <p class="text-text-secondary">Verificando autenticação...</p>
      </div>
    </div>
    <NuxtLayout v-else>
      <NuxtRouteAnnouncer />
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '~/composables/useAuth'

const router = useRouter()
const route = useRoute()
const { checkAuth, user } = useAuth()
const authChecking = ref(true)

// Verifica autenticação ao montar o componente
onMounted(async () => {
  await checkAuth()
  
  // Se está logado e tenta acessar login, redireciona para home
  if (user.value && route.path === '/login') {
    await router.push('/')
  }

  // Se não está logado e tenta acessar rota protegida, redireciona para login
  if (!user.value && route.path !== '/login') {
    await router.push('/login')
  }
  
  authChecking.value = false
})

// Monitora mudanças de rota
watch(() => route.path, async () => {
  await checkAuth()

  // Se está logado e tenta acessar login, redireciona para home
  if (user.value && route.path === '/login') {
    await router.push('/')
  }

  // Se não está logado e tenta acessar rota protegida, redireciona para login
  if (!user.value && route.path !== '/login') {
    await router.push('/login')
  }
})
</script>
