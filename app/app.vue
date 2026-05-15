<template>
  <div>
    <NuxtLayout>
      <NuxtRouteAnnouncer />
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '~/composables/useAuth'

const router = useRouter()
const route = useRoute()
const { checkAuth, user } = useAuth()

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

