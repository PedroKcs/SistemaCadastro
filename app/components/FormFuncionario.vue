<template>
  <div class="bg-surface-light rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
    <h2 class="text-3xl font-bold text-text-primary mb-8">
      {{ isNovo ? 'Novo Funcionário' : 'Editar Funcionário' }}
    </h2>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Nome -->
      <Input
        v-model="form.nome"
        type="text"
        label="Nome"
        placeholder="Digite o nome"
        required
      />

      <!-- Cargo -->
      <BaseDropdown
        v-model="form.cargo"
        :options="cargoOptions"
        label="Cargo"
        required
      />

      <!-- Email -->
      <Input
        v-model="form.email"
        type="email"
        label="Email"
        placeholder="Digite o email"
      />

      <!-- Endereço -->
      <Input
        v-model="form.endereco"
        type="text"
        label="Endereço"
        placeholder="Digite o endereço"
      />

      <!-- Salário -->
      <Input
        v-model="form.salario"
        type="number"
        label="Salário"
        placeholder="Digite o salário"
        required
      />

      <!-- Botão -->
      <Button
        type="submit"
        variant="primary"
        size="md"
        class="w-full"
      >
        {{ isNovo ? 'Salvar' : 'Editar' }}
      </Button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import Input from '~/components/Input.vue'
import Button from '~/components/Button.vue'
import BaseDropdown from '~/components/BaseDropdown.vue'
import type { Funcionario } from '~/types/funcionario'

interface Props {
  isNovo?: boolean
  funcionario?: Funcionario
}

const props = withDefaults(defineProps<Props>(), {
  isNovo: true,
})

const emit = defineEmits<{
  save: [funcionario: Omit<Funcionario, 'id'>]
  edit: [funcionario: Funcionario]
}>()

const cargoOptions = [
  'Gerente',
  'Assistente Administrativo',
  'Analista de Sistemas',
  'Técnico de TI',
  'Supervisor Operacional',
  'Contador',
  'Recepcionista',
  'Recursos Humanos',
  'Auxiliar Financeiro',
  'Coordenador de Projetos',
]

const form = reactive({
  nome: props.funcionario?.nome || '',
  cargo: props.funcionario?.cargo || '',
  email: props.funcionario?.email || '',
  endereco: props.funcionario?.endereco || '',
  salario: props.funcionario?.salario || 0,
})

const handleSubmit = () => {
  if (props.isNovo) {
    emit('save', {
      nome: form.nome,
      cargo: form.cargo,
      email: form.email,
      endereco: form.endereco,
      salario: Number(form.salario),
    })
  } else {
    emit('edit', {
      id: props.funcionario!.id,
      nome: form.nome,
      cargo: form.cargo,
      email: form.email,
      endereco: form.endereco,
      salario: Number(form.salario),
    })
  }
}

const resetForm = () => {
  form.nome = ''
  form.cargo = ''
  form.email = ''
  form.endereco = ''
  form.salario = 0
}

defineExpose({
  resetForm,
})
</script>
