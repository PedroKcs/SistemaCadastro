<template>
  <footer class="bg-secondary-900 text-text-inverse mt-auto">
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="grid grid-cols-3 gap-8 mb-8">
        <div>
          <h3 class="font-bold text-lg mb-4">Sobre</h3>
          <p class="text-secondary-300">
            Sistema de cadastro desenvolvido com Nuxt 4 e Tailwind CSS.
          </p>
        </div>
        <div>
          <h3 class="font-bold text-lg mb-4">Links</h3>
          <ul class="space-y-2 text-secondary-300">
            <li>
              <NuxtLink to="/" class="hover:text-primary-300 transition-colors">
                Home
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/novo-cadastro" class="hover:text-primary-300 transition-colors">
                Novo Cadastro
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="font-bold text-lg mb-4">Contato</h3>
          <p class="text-secondary-300">
            Email: contato@cadastrosistema.com
          </p>
        </div>
      </div>
      <div class="border-t border-secondary-700 pt-4 text-center text-secondary-400">
        <p>&copy; 2026 CadastroSistema. Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>
