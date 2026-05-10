<template>
  <header class="bg-primary-500 text-white shadow-lg">
    <nav class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
      <div class="text-2xl font-bold">
        CadastroSistema
      </div>
      <ul class="flex gap-6">
        <li>
          <NuxtLink to="/" class="hover:text-primary-100 transition-colors">
            Home
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/novo-cadastro" class="hover:text-primary-100 transition-colors">
            Novo Cadastro
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/login" class="hover:text-primary-100 transition-colors">
            Login
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
</script>
