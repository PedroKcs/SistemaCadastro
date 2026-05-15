import { ref, computed } from 'vue'
import { createClient } from '@supabase/supabase-js'

const user = ref(null)
const loading = ref(false)
const error = ref<string | null>(null)

let supabase: any = null

const initSupabase = () => {
  if (supabase) return supabase

  const config = useRuntimeConfig()
  const supabaseUrl = config.public.supabaseUrl
  const supabaseKey = config.public.supabaseKey

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase URL ou Key não configurados')
  }

  supabase = createClient(supabaseUrl, supabaseKey)
  return supabase
}

export const useAuth = () => {
  const isAuthenticated = computed(() => !!user.value)

  const login = async (email: string, password: string) => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      const { data, error: authError } = await client.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) {
        error.value = authError.message
        return false
      }

      user.value = data.user
      return true
    } catch (err: any) {
      error.value = err.message || 'Erro ao fazer login'
      return false
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      const { error: authError } = await client.auth.signOut()

      if (authError) {
        error.value = authError.message
        return false
      }

      user.value = null
      return true
    } catch (err: any) {
      error.value = err.message || 'Erro ao fazer logout'
      return false
    } finally {
      loading.value = false
    }
  }

  const register = async (email: string, password: string) => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      const { data, error: authError } = await client.auth.signUp({
        email,
        password,
      })

      if (authError) {
        error.value = authError.message
        return false
      }

      user.value = data.user
      return true
    } catch (err: any) {
      error.value = err.message || 'Erro ao criar conta'
      return false
    } finally {
      loading.value = false
    }
  }

  const checkAuth = async () => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      const { data, error: sessionError } = await client.auth.getSession()
      
      if (sessionError) {
        error.value = sessionError.message
        user.value = null
        return false
      }

      if (data.session?.user) {
        user.value = data.session.user
        return true
      } else {
        user.value = null
        return false
      }
    } catch (err: any) {
      error.value = err.message
      user.value = null
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    user,
    loading,
    error,
    isAuthenticated,
    login,
    logout,
    register,
    checkAuth,
  }
}
