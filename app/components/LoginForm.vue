<template>
  <div class="w-full max-w-md mx-auto">
    <div class="bg-surface-light rounded-lg shadow-lg overflow-hidden">
      <!-- Abas com background -->
      <div class="flex bg-background-default">
        <button
          @click="activeTab = 'login'"
          :class="[
            'flex-1 py-4 px-6 font-semibold transition-colors text-center',
            activeTab === 'login'
              ? 'bg-primary-100 text-primary-500'
              : 'bg-background-default text-text-secondary hover:text-text-primary'
          ]"
        >
          Entrar
        </button>
        <button
          @click="activeTab = 'register'"
          :class="[
            'flex-1 py-4 px-6 font-semibold transition-colors text-center',
            activeTab === 'register'
              ? 'bg-primary-100 text-primary-500'
              : 'bg-background-default text-text-secondary hover:text-text-primary'
          ]"
        >
          Criar Conta
        </button>
      </div>

      <!-- Conteúdo -->
      <div class="p-8">
        <!-- Aba Login -->
        <form v-if="activeTab === 'login'" @submit.prevent="handleLogin" class="space-y-6">
          <h2 class="text-3xl font-bold text-text-primary text-center mb-8">
            Entre na sua conta
          </h2>

          <Input
            v-model="loginForm.email"
            type="email"
            label="E-mail"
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
                placeholder="Digite sua senha"
                :class="[
                  'w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200 pr-10 focus:outline-none',
                  showErrors && passwordError
                    ? 'border-error-500 bg-error-50 text-text-primary focus:border-error-700'
                    : 'border-border-default bg-surface-light text-text-primary focus:border-primary-500'
                ]"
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
                </svg>
              </button>
            </div>
            <p v-if="showErrors && passwordError" class="text-error-500 text-sm mt-1">
              {{ passwordError }}
            </p>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            class="w-full"
            :disabled="authLoading"
          >
            {{ authLoading ? 'Entrando...' : 'Entrar' }}
          </Button>

          <!-- Erro geral -->
          <div v-if="showErrors && loginError" class="bg-error-50 border-l-4 border-error-500 p-4 rounded flex items-start gap-3">
            <svg class="w-5 h-5 text-error-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
            </svg>
            <p class="text-error-700 text-sm font-medium">{{ loginError }}</p>
          </div>

          <!-- Sucesso -->
          <div v-if="showSuccess" class="bg-success-50 border-l-4 border-success-500 p-4 rounded flex items-start gap-3">
            <svg class="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <p class="text-success-700 text-sm font-medium">Login realizado com sucesso!</p>
          </div>
        </form>

        <!-- Aba Criar Conta -->
        <form v-if="activeTab === 'register'" @submit.prevent="handleRegister" class="space-y-6">
          <h2 class="text-3xl font-bold text-text-primary text-center mb-8">
            Crie sua conta
          </h2>

          <Input
            v-model="registerForm.email"
            type="email"
            label="E-mail"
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
                placeholder="Digite sua senha"
                class="w-full px-4 py-3 rounded-lg border-2 border-border-default bg-surface-light text-text-primary focus:outline-none focus:border-primary-500 transition-colors duration-200 pr-10"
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
                placeholder="Confirme sua senha"
                class="w-full px-4 py-3 rounded-lg border-2 border-border-default bg-surface-light text-text-primary focus:outline-none focus:border-primary-500 transition-colors duration-200 pr-10"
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
                </svg>
              </button>
            </div>
          </div>
          <Button
            type="submit"
            variant="primary"
            size="md"
            class="w-full"
            :disabled="authLoading"
          >
            {{ authLoading ? 'Criando conta...' : 'Criar Conta' }}
          </Button>

          <!-- Erro geral -->
          <div v-if="showErrors && loginError" class="bg-error-50 border-l-4 border-error-500 p-4 rounded flex items-start gap-3">
            <svg class="w-5 h-5 text-error-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
            </svg>
            <p class="text-error-700 text-sm font-medium">{{ loginError }}</p>
          </div>

          <!-- Sucesso -->
          <div v-if="showSuccess" class="bg-success-50 border-l-4 border-success-500 p-4 rounded flex items-start gap-3">
            <svg class="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <p class="text-success-700 text-sm font-medium">Conta criada com sucesso!</p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import Input from '~/components/Input.vue'
import Button from '~/components/Button.vue'
import { useAuth } from '~/composables/useAuth'

const { login, register, loading: authLoading, error: authError } = useAuth()

const activeTab = ref<'login' | 'register'>('login')
const showLoginPassword = ref(false)
const showRegisterPassword = ref(false)
const showRegisterConfirmPassword = ref(false)
const loginError = ref<string | null>(null)
const emailError = ref<string | null>(null)
const passwordError = ref<string | null>(null)
const showErrors = ref(false)
const showSuccess = ref(false)

const loginForm = reactive({
  email: '',
  password: '',
})

const registerForm = reactive({
  email: '',
  password: '',
  confirmPassword: '',
})

// Validar email
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validar formulário de login
const validateLoginForm = (): boolean => {
  passwordError.value = null

  let isValid = true

  // Validar senha
  if (!loginForm.password.trim()) {
    passwordError.value = 'Por favor, insira sua senha'
    isValid = false
  }

  return isValid
}

const handleLogin = async () => {
  showErrors.value = true
  showSuccess.value = false
  loginError.value = null

  console.log('Tentando fazer login com:', loginForm.email)

  // Validar formulário
  if (!validateLoginForm()) {
    return
  }

  const success = await login(loginForm.email, loginForm.password)

  console.log('Resultado do login:', success)
  console.log('Erro do auth:', authError.value)

  if (success) {
    showSuccess.value = true
    // Redirecionar para home após 1.5 segundos
    setTimeout(() => {
      navigateTo('/')
    }, 1500)
  } else {
    // Traduzir mensagens de erro comuns do Supabase
    let errorMessage = authError.value || 'Email ou senha incorretos. Por favor, tente novamente.'
    
    if (errorMessage.includes('Invalid login credentials')) {
      errorMessage = 'Email ou senha incorretos. Por favor, tente novamente.'
    } else if (errorMessage.includes('Email not confirmed')) {
      errorMessage = 'Email não confirmado. Verifique sua caixa de entrada.'
    } else if (errorMessage.includes('User not found')) {
      errorMessage = 'Usuário não encontrado. Verifique o email.'
    }
    
    loginError.value = errorMessage
  }
}

// Validar formulário de registro
const validateRegisterForm = (): boolean => {
  let isValid = true
  const errors: { [key: string]: string } = {}

  // Validar email
  if (!registerForm.email.trim()) {
    errors.email = 'Por favor, insira seu email'
    isValid = false
  } else if (!isValidEmail(registerForm.email)) {
    errors.email = 'Email inválido'
    isValid = false
  }

  // Validar senha
  if (!registerForm.password.trim()) {
    errors.password = 'Por favor, insira uma senha'
    isValid = false
  } else if (registerForm.password.length < 6) {
    errors.password = 'A senha deve ter pelo menos 6 caracteres'
    isValid = false
  }

  // Validar confirmação de senha
  if (!registerForm.confirmPassword.trim()) {
    errors.confirmPassword = 'Por favor, confirme sua senha'
    isValid = false
  } else if (registerForm.password !== registerForm.confirmPassword) {
    errors.confirmPassword = 'As senhas não correspondem'
    isValid = false
  }

  return isValid
}

const handleRegister = async () => {
  showErrors.value = true
  loginError.value = null

  // Validar formulário
  if (!validateRegisterForm()) {
    return
  }

  const success = await register(registerForm.email, registerForm.password)

  if (success) {
    showSuccess.value = true
    // Limpar formulário
    registerForm.email = ''
    registerForm.password = ''
    registerForm.confirmPassword = ''
    
    // Redirecionar para home após 1.5 segundos
    setTimeout(() => {
      navigateTo('/')
    }, 1500)
  } else {
    // Traduzir mensagens de erro comuns do Supabase
    let errorMessage = authError.value || 'Erro ao criar conta. Por favor, tente novamente.'
    
    if (errorMessage.includes('already registered')) {
      errorMessage = 'Este email já está registrado. Tente fazer login.'
    } else if (errorMessage.includes('password')) {
      errorMessage = 'A senha não atende aos requisitos de segurança.'
    }
    
    loginError.value = errorMessage
  }
}
</script>
