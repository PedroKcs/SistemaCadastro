import { ref } from 'vue'
import { createClient } from '@supabase/supabase-js'
import type { Funcionario } from '~/types/funcionario'

const funcionarios = ref<Funcionario[]>([])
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

export const useFuncionarios = () => {
  const fetchFuncionarios = async () => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      console.log('Iniciando busca de funcionários...')
      
      const { data, error: fetchError } = await client
        .from('funcionarios')
        .select('*')

      console.log('Resposta do Supabase:', { data, fetchError })

      if (fetchError) {
        console.error('Erro ao buscar:', fetchError)
        error.value = fetchError.message
        funcionarios.value = []
        return false
      }

      console.log('Funcionários encontrados:', data)
      funcionarios.value = data || []
      return true
    } catch (err: any) {
      console.error('Erro na busca:', err)
      error.value = err.message || 'Erro ao buscar funcionários'
      funcionarios.value = []
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    funcionarios,
    loading,
    error,
    fetchFuncionarios,
  }
}
