<template>
  <div class="p-8">
    <div class="mb-6">
      <BackButton />
    </div>

    <FormFuncionario 
      ref="formRef"
      :is-novo="true" 
      @save="handleSave" 
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BackButton from '~/components/BackButton.vue'
import FormFuncionario from '~/components/FormFuncionario.vue'
import { useFuncionarios } from '~/composables/useFuncionarios'
import { useToast } from '~/composables/useToast'
import type { Funcionario } from '~/types/funcionario'

definePageMeta({
  layout: 'default',
})

const formRef = ref<InstanceType<typeof FormFuncionario>>()
const { createFuncionario, error: funcionarioError } = useFuncionarios()
const { success, error } = useToast()

const handleSave = async (funcionario: Omit<Funcionario, 'id'>) => {
  const result = await createFuncionario(funcionario)

  if (result) {
    success('Funcionário salvo com sucesso!')
    // Resetar o formulário
    if (formRef.value) {
      formRef.value.resetForm()
    }
  } else {
    error(funcionarioError.value || 'Erro ao salvar funcionário')
  }
}
</script>
