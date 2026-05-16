<template>
  <div class="overflow-x-auto">
    <table class="w-full border-collapse">
      <thead>
        <tr class="bg-primary-500 text-white">
          <th class="border border-border-default px-4 py-3 text-left">Nome</th>
          <th class="border border-border-default px-4 py-3 text-left">Cargo</th>
          <th class="border border-border-default px-4 py-3 text-left">Email</th>
          <th class="border border-border-default px-4 py-3 text-left">Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="funcionario in funcionarios" :key="funcionario.id" class="hover:bg-background-default transition-colors">
          <td class="border border-border-default px-4 py-3 text-text-primary">{{ funcionario.nome }}</td>
          <td class="border border-border-default px-4 py-3 text-text-primary">{{ funcionario.cargo }}</td>
          <td class="border border-border-default px-4 py-3 text-text-primary">{{ funcionario.email || '-' }}</td>
          <td class="border border-border-default px-4 py-3 text-text-primary">
            <div class="flex gap-2 items-center">
              <NuxtLink
                :to="`/funcionarios/${funcionario.id}`"
                @click="handleEdit(funcionario)"
                class="px-3 py-1 bg-primary-500 text-white rounded hover:bg-primary-600 transition-colors text-sm"
              >
                Editar
              </NuxtLink>
              
              <button
                @click="handleDelete(funcionario)"
                class="p-2 hover:bg-error-50 rounded transition-colors"
                title="Deletar funcionário"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  stroke-width="2" 
                  stroke-linecap="round" 
                  stroke-linejoin="round"
                  class="text-error-500"
                >
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  <line x1="10" y1="11" x2="10" y2="17"></line>
                  <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <ConfirmDialog
      :is-open="showDeleteDialog"
      title="Confirmar Exclusão"
      message="Você realmente deseja deletar este funcionário? Esta ação pode ser desfeita nos próximos 5 segundos."
      confirm-text="Sim, deletar"
      cancel-text="Cancelar"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />

    <UndoToast
      :is-visible="showUndoToast"
      :message="`${deletedFuncionario?.nome} foi deletado`"
      :duration="5000"
      @undo="undoDelete"
      @expired="finalizeDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useFuncionarioStore } from '~/stores/funcionarioStore'
import { useFuncionarios } from '~/composables/useFuncionarios'
import { useToast } from '~/composables/useToast'
import ConfirmDialog from '~/components/ConfirmDialog.vue'
import UndoToast from '~/components/UndoToast.vue'
import type { Funcionario } from '~/types/funcionario'

interface Props {
  funcionarios: Funcionario[]
}

defineProps<Props>()

const funcionarioStore = useFuncionarioStore()
const { deleteFuncionario, restoreFuncionario } = useFuncionarios()
const { success, error: showError } = useToast()

const showDeleteDialog = ref(false)
const showUndoToast = ref(false)
const funcionarioToDelete = ref<Funcionario | null>(null)
const deletedFuncionario = ref<Funcionario | null>(null)

const handleEdit = (funcionario: Funcionario) => {
  funcionarioStore.setFuncionarioSelecionado(funcionario)
}

const handleDelete = (funcionario: Funcionario) => {
  funcionarioToDelete.value = funcionario
  showDeleteDialog.value = true
}

const confirmDelete = async () => {
  if (!funcionarioToDelete.value) return

  showDeleteDialog.value = false
  deletedFuncionario.value = { ...funcionarioToDelete.value }
  
  const result = await deleteFuncionario(funcionarioToDelete.value.id)
  
  if (result) {
    showUndoToast.value = true
  } else {
    showError('Erro ao deletar funcionário')
  }
  
  funcionarioToDelete.value = null
}

const cancelDelete = () => {
  showDeleteDialog.value = false
  funcionarioToDelete.value = null
}

const undoDelete = async () => {
  if (!deletedFuncionario.value) return

  showUndoToast.value = false
  
  const result = await restoreFuncionario(deletedFuncionario.value)
  
  if (result) {
    success('Funcionário restaurado com sucesso!')
  } else {
    showError('Erro ao restaurar funcionário')
  }
  
  deletedFuncionario.value = null
}

const finalizeDelete = () => {
  showUndoToast.value = false
  if (deletedFuncionario.value) {
    success('Funcionário deletado permanentemente')
  }
  deletedFuncionario.value = null
}
</script>

