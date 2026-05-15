export default defineNuxtPlugin(async (nuxtApp) => {
  const { checkAuth, isAuthenticated } = useAuth()

  // Verifica a sessão ao carregar o app
  await checkAuth()

  // Se não está autenticado, redireciona para login
  if (!isAuthenticated.value) {
    await navigateTo('/login')
  }
})
