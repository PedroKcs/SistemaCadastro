export default defineRouteMiddleware(async (to, from) => {
  const { isAuthenticated, checkAuth } = useAuth()

  // Se já está autenticado, deixa passar
  if (isAuthenticated.value) {
    return
  }

  // Verifica a sessão no Supabase
  await checkAuth()

  // Se ainda não está autenticado e não é a página de login, redireciona
  if (!isAuthenticated.value && to.path !== '/login') {
    return navigateTo('/login')
  }

  // Se está autenticado e tenta acessar login, redireciona para home
  if (isAuthenticated.value && to.path === '/login') {
    return navigateTo('/')
  }
})
