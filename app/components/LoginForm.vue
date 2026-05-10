<template>
  <div class="w-full max-w-md mx-auto">
    <div class="bg-surface-light rounded-lg shadow-lg p-8">
      <!-- Abas -->
      <div class="flex gap-4 mb-6">
        <button
          @click="activeTab = 'login'"
          :class="[
            'pb-2 px-4 font-semibold transition-colors relative',
            activeTab === 'login'
              ? 'text-primary-500'
              : 'text-text-secondary hover:text-text-primary'
          ]"
        >
          Entrar
          <div
            v-if="activeTab === 'login'"
            class="absolute bottom-0 left-0 right-0 h-1 bg-primary-500"
          />
        </button>
        <button
          @click="activeTab = 'register'"
          :class="[
            'pb-2 px-4 font-semibold transition-colors relative',
            activeTab === 'register'
              ? 'text-primary-500'
              : 'text-text-secondary hover:text-text-primary'
          ]"
        >
          Criar Conta
          <div
            v-if="activeTab === 'register'"
            class="absolute bottom-0 left-0 right-0 h-1 bg-primary-500"
          />
        </button>
      </div>
      <div class="h-px bg-border-light mb-8" />

      <!-- Aba Login -->
      <form v-if="activeTab === 'login'" class="space-y-6">
        <Input
          v-model="loginForm.email"
          type="email"
          label="Email"
          placeholder="seu@email.com"
          required
        />
        <div>
          <label class="block text-sm font-medium text-text-primary mb-2">
            Senha
            <span class="text-error-500">*</span>
          </label>
          <div class="relative">
            <input
              v-model="loginForm.password"
              :type="showLoginPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="w-full px-4 py-2 rounded-lg border-2 border-border-default bg-surface-light text-text-primary focus:outline-none focus:border-primary-500 transition-colors duration-200 pr-10"
            />
            <button
              type="button"
              @click="showLoginPassword = !showLoginPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary-500 transition-colors"
            >
              <svg v-if="showLoginPassword" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
              </svg>
              <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clip-rule="evenodd" />
                <path d="M15.171 13.576l1.414 1.414a1 1 0 00.707-.293 1 1 0 00-.707-1.707l-1.414-1.414m2.121-2.121l1.414 1.414a1 1 0 001.414-1.414l-1.414-1.414" />
              </svg>
            </button>
          </div>
        </div>
        <Button
          type="submit"
          variant="primary"
          size="md"
          class="w-full"
        >
          Entrar
        </Button>
      </form>

      <!-- Aba Criar Conta -->
      <form v-if="activeTab === 'register'" class="space-y-6">
        <Input
          v-model="registerForm.email"
          type="email"
          label="Email"
          placeholder="seu@email.com"
          required
        />
        <div>
          <label class="block text-sm font-medium text-text-primary mb-2">
            Senha
            <span class="text-error-500">*</span>
          </label>
          <div class="relative">
            <input
              v-model="registerForm.password"
              :type="showRegisterPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="w-full px-4 py-2 rounded-lg border-2 border-border-default bg-surface-light text-text-primary focus:outline-none focus:border-primary-500 transition-colors duration-200 pr-10"
            />
            <button
              type="button"
              @click="showRegisterPassword = !showRegisterPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary-500 transition-colors"
            >
              <svg v-if="showRegisterPassword" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
              </svg>
              <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clip-rule="evenodd" />
                <path d="M15.171 13.576l1.414 1.414a1 1 0 00.707-.293 1 1 0 00-.707-1.707l-1.414-1.414m2.121-2.121l1.414 1.414a1 1 0 001.414-1.414l-1.414-1.414" />
              </svg>
            </button>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-text-primary mb-2">
            Confirmar Senha
            <span class="text-error-500">*</span>
          </label>
          <div class="relative">
            <input
              v-model="registerForm.confirmPassword"
              :type="showRegisterConfirmPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="w-full px-4 py-2 rounded-lg border-2 border-border-default bg-surface-light text-text-primary focus:outline-none focus:border-primary-500 transition-colors duration-200 pr-10"
            />
            <button
              type="button"
              @click="showRegisterConfirmPassword = !showRegisterConfirmPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary-500 transition-colors"
            >
              <svg v-if="showRegisterConfirmPassword" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
              </svg>
              <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clip-rule="evenodd" />
                <path d="M15.171 13.576l1.414 1.414a1 1 0 00.707-.293 1 1 0 00-.707-1.707l-1.414-1.414m2.121-2.121l1.414 1.414a1 1 0 001.414-1.414l-1.414-1.414" />
              </svg>
            </button>
          </div>
        </div>
        <Button
          type="submit"
          variant="primary"
          size="md"
          class="w-full"
        >
          Criar Conta
        </Button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import Input from '~/components/Input.vue'
import Button from '~/components/Button.vue'

const activeTab = ref<'login' | 'register'>('login')
const showLoginPassword = ref(false)
const showRegisterPassword = ref(false)
const showRegisterConfirmPassword = ref(false)

const loginForm = reactive({
  email: '',
  password: '',
})

const registerForm = reactive({
  email: '',
  password: '',
  confirmPassword: '',
})
</script>
