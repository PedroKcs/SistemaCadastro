<template>
  <div class="p-8">
    <div class="mb-6">
      <BackButton />
    </div>
    
    <h1 class="text-4xl font-bold text-text-primary mb-8">Funcionários</h1>

    <LoadingState v-if="loading" message="Carregando funcionários..." />
    <ErrorState v-else-if="error" :message="error" />
    <EmptyState v-else-if="funcionarios.length === 0" message="Nenhum funcionário encontrado." />
    <FuncionariosTable v-else :funcionarios="funcionarios" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import BackButton from '~/components/BackButton.vue'
import FuncionariosTable from '~/components/FuncionariosTable.vue'
import LoadingState from '~/components/LoadingState.vue'
import ErrorState from '~/components/ErrorState.vue'
import EmptyState from '~/components/EmptyState.vue'
import { useFuncionarios } from '~/composables/useFuncionarios'

definePageMeta({
  layout: 'default',
})

const route = useRoute()
const { funcionarios, loading, error, fetchFuncionarios } = useFuncionarios()

onMounted(async () => {
  await fetchFuncionarios()
})

// Recarrega a lista quando voltar para a página
watch(() => route.path, async (newPath) => {
  if (newPath === '/funcionarios') {
    await fetchFuncionarios()
  }
})
</script>
