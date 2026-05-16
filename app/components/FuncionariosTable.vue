<template>
  <div class="overflow-x-auto">
    <table class="w-full border-collapse">
      <thead>
        <tr class="bg-primary-500 text-white">
          <th class="border border-border-default px-4 py-3 text-left">Nome</th>
          <th class="border border-border-default px-4 py-3 text-left">Cargo</th>
          <th class="border border-border-default px-4 py-3 text-left">Email</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="funcionario in funcionarios" :key="funcionario.id" class="hover:bg-background-default transition-colors">
          <td class="border border-border-default px-4 py-3 text-text-primary">{{ funcionario.nome }}</td>
          <td class="border border-border-default px-4 py-3 text-text-primary">{{ funcionario.cargo }}</td>
          <td class="border border-border-default px-4 py-3 text-text-primary">{{ funcionario.email || '-' }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import type { Funcionario } from '~/types/funcionario'

interface Props {
  funcionarios: Funcionario[]
}

defineProps<Props>()
</script>

