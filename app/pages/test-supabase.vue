<template>
  <div class="p-8">
    <h1 class="text-2xl font-bold mb-4">Teste Supabase</h1>
    
    <div class="space-y-4">
      <div>
        <p class="font-semibold">URL:</p>
        <p class="text-sm text-gray-600">{{ supabaseUrl }}</p>
      </div>
      
      <div>
        <p class="font-semibold">Key:</p>
        <p class="text-sm text-gray-600">{{ supabaseKey ? 'Configurada' : 'Não configurada' }}</p>
      </div>

      <button
        @click="testConnection"
        class="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Testar Conexão
      </button>

      <div v-if="testResult" class="mt-4 p-4 bg-gray-100 rounded">
        <p class="font-semibold">Resultado:</p>
        <pre class="text-sm">{{ testResult }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { createClient } from '@supabase/supabase-js'

const config = useRuntimeConfig()
const supabaseUrl = ref(config.public.supabaseUrl)
const supabaseKey = ref(config.public.supabaseKey)
const testResult = ref('')

const testConnection = async () => {
  try {
    console.log('Testando com URL:', supabaseUrl.value)
    console.log('Testando com Key:', supabaseKey.value ? 'sim' : 'não')

    const supabase = createClient(supabaseUrl.value, supabaseKey.value)
    
    // Tentar fazer uma chamada simples
    const { data, error } = await supabase.auth.getSession()
    
    if (error) {
      testResult.value = `Erro: ${error.message}`
    } else {
      testResult.value = `Sucesso! Sessão: ${JSON.stringify(data, null, 2)}`
    }
  } catch (err: any) {
    testResult.value = `Erro: ${err.message}`
  }
}
</script>
