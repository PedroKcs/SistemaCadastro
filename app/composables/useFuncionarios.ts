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

  const createFuncionario = async (funcionario: Omit<Funcionario, 'id'>) => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      console.log('Criando novo funcionário:', funcionario)

      const { data, error: createError } = await client
        .from('funcionarios')
        .insert([funcionario])
        .select()

      if (createError) {
        console.error('Erro ao criar:', createError)
        error.value = createError.message
        return false
      }

      console.log('Funcionário criado:', data)
      // Adicionar o novo funcionário à lista
      if (data && data.length > 0) {
        funcionarios.value.push(data[0])
      }
      return true
    } catch (err: any) {
      console.error('Erro na criação:', err)
      error.value = err.message || 'Erro ao criar funcionário'
      return false
    } finally {
      loading.value = false
    }
  }

  const fetchFuncionarioById = async (id: number) => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      console.log('Buscando funcionário com ID:', id)

      const { data, error: fetchError } = await client
        .from('funcionarios')
        .select('*')
        .eq('id', id)
        .single()

      if (fetchError) {
        console.error('Erro ao buscar funcionário:', fetchError)
        error.value = fetchError.message
        return null
      }

      console.log('Funcionário encontrado:', data)
      return data as Funcionario
    } catch (err: any) {
      console.error('Erro na busca:', err)
      error.value = err.message || 'Erro ao buscar funcionário'
      return null
    } finally {
      loading.value = false
    }
  }

  const updateFuncionario = async (funcionario: Funcionario) => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      console.log('Atualizando funcionário:', funcionario)

      const { data, error: updateError } = await client
        .from('funcionarios')
        .update({
          nome: funcionario.nome,
          cargo: funcionario.cargo,
          email: funcionario.email,
          endereco: funcionario.endereco,
          salario: funcionario.salario,
        })
        .eq('id', funcionario.id)
        .select()

      if (updateError) {
        console.error('Erro ao atualizar:', updateError)
        error.value = updateError.message
        return false
      }

      console.log('Funcionário atualizado:', data)
      // Atualizar na lista local
      const index = funcionarios.value.findIndex((f) => f.id === funcionario.id)
      if (index > -1 && data && data.length > 0) {
        funcionarios.value[index] = data[0]
      }
      return true
    } catch (err: any) {
      console.error('Erro na atualização:', err)
      error.value = err.message || 'Erro ao atualizar funcionário'
      return false
    } finally {
      loading.value = false
    }
  }

  const deleteFuncionario = async (id: number) => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      console.log('Deletando funcionário com ID:', id)

      const { error: deleteError } = await client
        .from('funcionarios')
        .delete()
        .eq('id', id)

      if (deleteError) {
        console.error('Erro ao deletar:', deleteError)
        error.value = deleteError.message
        return false
      }

      console.log('Funcionário deletado com sucesso')
      // Remover da lista local
      const index = funcionarios.value.findIndex((f) => f.id === id)
      if (index > -1) {
        funcionarios.value.splice(index, 1)
      }
      return true
    } catch (err: any) {
      console.error('Erro ao deletar:', err)
      error.value = err.message || 'Erro ao deletar funcionário'
      return false
    } finally {
      loading.value = false
    }
  }

  const restoreFuncionario = async (funcionario: Funcionario) => {
    loading.value = true
    error.value = null

    try {
      const client = initSupabase()
      console.log('Restaurando funcionário:', funcionario)

      const { data, error: restoreError } = await client
        .from('funcionarios')
        .insert([{
          nome: funcionario.nome,
          cargo: funcionario.cargo,
          email: funcionario.email,
          endereco: funcionario.endereco,
          salario: funcionario.salario,
        }])
        .select()

      if (restoreError) {
        console.error('Erro ao restaurar:', restoreError)
        error.value = restoreError.message
        return false
      }

      console.log('Funcionário restaurado:', data)
      // Adicionar de volta à lista
      if (data && data.length > 0) {
        funcionarios.value.push(data[0])
      }
      return true
    } catch (err: any) {
      console.error('Erro ao restaurar:', err)
      error.value = err.message || 'Erro ao restaurar funcionário'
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
    createFuncionario,
    fetchFuncionarioById,
    updateFuncionario,
    deleteFuncionario,
    restoreFuncionario,
  }
}
