<template>
  <div class="p-8">
    <div class="mb-6">
      <BackButton />
    </div>

    <div v-if="!loading" class="mb-8">
      <NuxtLink to="/" class="text-primary-500 hover:text-primary-600 transition-colors">
        ← Voltar
      </NuxtLink>
    </div>

    <LoadingState v-if="loading" />

    <FormFuncionario 
      v-else-if="funcionario"
      :is-novo="false"
      :funcionario="funcionario"
      @edit="handleEdit"
    />

    <div v-else class="text-center py-8">
      <p class="text-text-secondary">Funcionário não encontrado</p>
      <NuxtLink to="/" class="text-primary-500 hover:text-primary-600 mt-4 inline-block">
        ← Voltar para lista
      </NuxtLink>
    </div>

    <ConfirmDialog
      :is-open="showConfirmDialog"
      title="Confirmar Edição"
      message="Você tem certeza que deseja salvar as alterações deste funcionário?"
      confirm-text="Confirmar"
      cancel-text="Voltar para edição"
      @confirm="confirmEdit"
      @cancel="cancelEdit"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BackButton from '~/components/BackButton.vue'
import FormFuncionario from '~/components/FormFuncionario.vue'
import LoadingState from '~/components/LoadingState.vue'
import ConfirmDialog from '~/components/ConfirmDialog.vue'
import { useFuncionarios } from '~/composables/useFuncionarios'
import { useToast } from '~/composables/useToast'
import type { Funcionario } from '~/types/funcionario'

definePageMeta({
  layout: 'default',
  ssr: false,
})

const route = useRoute()
const router = useRouter()
const { fetchFuncionarioById, updateFuncionario, loading } = useFuncionarios()
const { success, error: showError } = useToast()

const funcionario = ref<Funcionario | null>(null)
const showConfirmDialog = ref(false)
const pendingEdit = ref<Funcionario | null>(null)

onMounted(async () => {
  const id = Number(route.params.id)
  if (id) {
    funcionario.value = await fetchFuncionarioById(id)
  }
})

const handleEdit = (editedFuncionario: Funcionario) => {
  pendingEdit.value = editedFuncionario
  showConfirmDialog.value = true
}

const confirmEdit = async () => {
  if (!pendingEdit.value) return

  showConfirmDialog.value = false
  
  const result = await updateFuncionario(pendingEdit.value)
  
  if (result) {
    success('Funcionário atualizado com sucesso!')
    setTimeout(() => {
      router.push('/funcionarios')
    }, 1500)
  } else {
    showError('Erro ao atualizar funcionário')
  }
  
  pendingEdit.value = null
}

const cancelEdit = () => {
  showConfirmDialog.value = false
  pendingEdit.value = null
}
</script>
