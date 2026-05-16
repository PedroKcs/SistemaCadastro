import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Funcionario } from '~/types/funcionario'

export const useFuncionarioStore = defineStore('funcionario', () => {
  const funcionarioSelecionado = ref<Funcionario | null>(null)

  const setFuncionarioSelecionado = (funcionario: Funcionario) => {
    funcionarioSelecionado.value = funcionario
  }

  const clearFuncionarioSelecionado = () => {
    funcionarioSelecionado.value = null
  }

  return {
    funcionarioSelecionado,
    setFuncionarioSelecionado,
    clearFuncionarioSelecionado,
  }
})
