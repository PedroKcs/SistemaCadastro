<template>
  <div class="p-8">
    <FormFuncionario :is-novo="true" @save="handleSave" />
  </div>
</template>

<script setup lang="ts">
import FormFuncionario from '~/components/FormFuncionario.vue'
import type { Funcionario } from '~/types/funcionario'

definePageMeta({
  layout: 'default',
})

const handleSave = async (funcionario: Omit<Funcionario, 'id'>) => {
  console.log('Salvando novo funcionário:', funcionario)
  // Implementar lógica de salvamento no Supabase
}
</script>

