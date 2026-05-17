# 📖 Guia de Desenvolvimento - Sistema de Cadastro

Este documento detalha o passo a passo de como o Sistema de Cadastro de Funcionários foi desenvolvido, desde a configuração inicial até as funcionalidades finais.

## 📑 Índice

1. [Configuração Inicial](#1-configuração-inicial)
2. [Sistema de Cores e Tailwind](#2-sistema-de-cores-e-tailwind)
3. [Componentes Base](#3-componentes-base)
4. [Layouts e Estrutura](#4-layouts-e-estrutura)
5. [Sistema de Autenticação](#5-sistema-de-autenticação)
6. [Proteção de Rotas](#6-proteção-de-rotas)
7. [CRUD de Funcionários](#7-crud-de-funcionários)
8. [Sistema de Notificações](#8-sistema-de-notificações)
9. [Dashboard e Navegação](#9-dashboard-e-navegação)
10. [Refinamentos Finais](#10-refinamentos-finais)

---

## 1. Configuração Inicial

### 1.1 Criar Projeto Nuxt 4

```bash
npx nuxi@latest init CadastroSistema
cd CadastroSistema
npm install
```

### 1.2 Instalar Tailwind CSS

```bash
npm install -D @nuxtjs/tailwindcss
```

**Configurar `nuxt.config.ts`:**

```typescript
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  srcDir: 'app',
  modules: ['@nuxtjs/tailwindcss'],
})
```

### 1.3 Instalar Supabase

```bash
npm install @supabase/supabase-js
```

**Adicionar configuração no `nuxt.config.ts`:**

```typescript
runtimeConfig: {
  public: {
    supabaseUrl: process.env.SUPABASE_URL || '',
    supabaseKey: process.env.SUPABASE_KEY || '',
  },
},
build: {
  transpile: ['@supabase/supabase-js'],
},
```

---

## 2. Sistema de Cores e Tailwind

### 2.1 Criar `tailwind.config.ts`

Definir paleta de cores semânticas:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#1E88E5',  // Azul principal
        600: '#1976D2',
        // ... outras variações
      },
      secondary: {
        900: '#0F0F0F',  // Preto
        // ... outras variações
      },
      // success, error, warning, info, etc.
    },
  },
},
```

### 2.2 Criar `app/assets/css/main.css`

```css
@import "tailwindcss";
```

---

## 3. Componentes Base

### 3.1 Componente Button (`app/components/Button.vue`)

Criar botão reutilizável com variantes:
- `primary` - Azul
- `secondary` - Cinza
- Tamanhos: `sm`, `md`, `lg`

**Características:**
- Props para variant e size
- Slots para conteúdo
- Estados hover e disabled

### 3.2 Componente Input (`app/components/Input.vue`)

Criar input reutilizável:
- Label opcional
- Tipos: text, email, password, number
- Toggle de visibilidade para senha (emoji 👁️)
- v-model para two-way binding

### 3.3 Componente BaseDropdown (`app/components/BaseDropdown.vue`)

Dropdown usando Headless UI:
- Lista de opções
- Busca/filtro
- Seleção única
- Estilização com Tailwind

---

## 4. Layouts e Estrutura

### 4.1 Header (`app/components/Header.vue`)

Criar header com:
- Logo com letra alfa (Α) em quadrado azul
- Nome do sistema
- Links de navegação (Home, Novo Cadastro)
- Botão de Sair
- Fundo preto (secondary-900)

### 4.2 Footer (`app/components/Footer.vue`)

Footer simples com copyright.

### 4.3 Layouts

**`app/layouts/default.vue`:**
- Header + Conteúdo + Footer + Toast

**`app/layouts/blank.vue`:**
- Apenas conteúdo + Toast (para login)

---

## 5. Sistema de Autenticação

### 5.1 Composable `useAuth` (`app/composables/useAuth.ts`)

Criar composable com funções:
- `login(email, password)` - Login com Supabase
- `register(email, password)` - Criar conta
- `logout()` - Fazer logout
- `checkAuth()` - Verificar sessão
- Estado: `user`, `loading`, `error`

**Inicializar Supabase:**

```typescript
const supabase = createClient(supabaseUrl, supabaseKey)
```

### 5.2 Componente LoginForm (`app/components/LoginForm.vue`)

Criar formulário com:
- Duas abas: "Entrar" e "Criar Conta"
- Campos: email e senha
- Toggle de visibilidade de senha
- Validação de campos
- Mensagens de erro/sucesso
- Integração com `useAuth`

### 5.3 Página de Login (`app/pages/login.vue`)

- Layout: `blank`
- Renderizar `LoginForm`
- Redirecionar para home após login

---

## 6. Proteção de Rotas

### 6.1 Middleware no `app.vue`

Implementar verificação de autenticação:

```typescript
onMounted(async () => {
  await checkAuth()
  
  // Se logado e tenta acessar login → redireciona para home
  if (user.value && route.path === '/login') {
    await router.push('/')
  }
  
  // Se não logado e tenta acessar rota protegida → redireciona para login
  if (!user.value && route.path !== '/login') {
    await router.push('/login')
  }
})
```

### 6.2 Loading State

Adicionar tela de loading enquanto verifica autenticação:

```vue
<div v-if="authChecking">
  <LoadingState />
</div>
```

---

## 7. CRUD de Funcionários

### 7.1 Tipos TypeScript (`app/types/funcionario.ts`)

```typescript
export interface Funcionario {
  id: number
  nome: string
  cargo: string
  endereco: string | null
  email: string | null
  salario: number
}
```

### 7.2 Composable `useFuncionarios` (`app/composables/useFuncionarios.ts`)

Criar funções para:
- `fetchFuncionarios()` - Buscar todos
- `fetchFuncionarioById(id)` - Buscar por ID
- `createFuncionario(data)` - Criar novo
- `updateFuncionario(data)` - Atualizar
- `deleteFuncionario(id)` - Deletar

**Exemplo de busca:**

```typescript
const { data, error } = await supabase
  .from('funcionarios')
  .select('*')
```

### 7.3 Componente FormFuncionario (`app/components/FormFuncionario.vue`)

Formulário reutilizável com:
- Prop `isNovo` (boolean) - Define se é criação ou edição
- Prop `funcionario` (opcional) - Dados para edição
- Campos: nome, cargo, email, endereço, salário
- Dropdown para cargo (10 opções)
- Emits: `save` e `edit`
- Método `resetForm()` exposto

### 7.4 Componente FuncionariosTable (`app/components/FuncionariosTable.vue`)

Tabela com:
- Colunas: Nome, Cargo, Email, Ações
- Botão "Editar" (azul)
- Botão "Deletar" (ícone SVG de lixeira)
- Modal de confirmação para deletar
- Integração com Pinia para edição

### 7.5 Estados de Loading/Error/Empty

Criar componentes:
- `LoadingState.vue` - Spinner + mensagem
- `ErrorState.vue` - Mensagem de erro
- `EmptyState.vue` - Mensagem quando vazio

### 7.6 Páginas

**`app/pages/funcionarios/index.vue`:**
- Lista de funcionários
- Usa `FuncionariosTable`
- Recarrega ao voltar para a página

**`app/pages/funcionarios/[id].vue`:**
- Edição de funcionário
- Busca por ID
- Modal de confirmação
- Redireciona após salvar

**`app/pages/NovoCadastro.vue`:**
- Cadastro de novo funcionário
- Usa `FormFuncionario` com `isNovo=true`
- Reseta form após salvar

---

## 8. Sistema de Notificações

### 8.1 Store de Toast (`app/stores/toastStore.ts`)

Criar store Pinia com:
- Array de toasts
- Função `addToast(message, type, duration)`
- Função `removeToast(id)`
- Tipos: success, error, info, warning, loading

### 8.2 Componente Toast (`app/components/Toast.vue`)

Componente de notificação:
- Posição: top-right
- Animação de entrada/saída
- Auto-dismiss após X segundos
- Cores por tipo (success=verde, error=vermelho, etc.)

### 8.3 Composable `useToast` (`app/composables/useToast.ts`)

Wrapper para facilitar uso:

```typescript
const { success, error, info, warning } = useToast()

success('Funcionário salvo!')
error('Erro ao salvar')
```

---

## 9. Dashboard e Navegação

### 9.1 Componente DashboardCard (`app/components/DashboardCard.vue`)

Card clicável com:
- Ícone SVG (slot)
- Título
- Descrição
- Link (NuxtLink)
- Animações hover (scale, border)

### 9.2 Página Dashboard (`app/pages/index.vue`)

Dashboard com:
- Grid responsivo (1/2/3 colunas)
- Cards:
  - Funcionários → `/funcionarios`
  - Novo Cadastro → `/NovoCadastro`
- Ícones SVG de pessoas

### 9.3 Componente BackButton (`app/components/BackButton.vue`)

Botão de voltar com:
- Seta SVG apontando para esquerda
- Animação de preenchimento no hover
- Função `router.back()`
- Texto "Voltar"

**Animação CSS:**

```css
.arrow-fill {
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  transition: stroke-dashoffset 0.6s ease-in-out;
}

.group:hover .arrow-fill {
  stroke-dashoffset: 0;
}
```

---

## 10. Refinamentos Finais

### 10.1 Modais

**ConfirmDialog (`app/components/ConfirmDialog.vue`):**
- Modal genérico de confirmação
- Props: title, message, confirmText, cancelText
- Emits: confirm, cancel
- Botão de confirmar em vermelho para deletar
- Botão de cancelar com borda azul

### 10.2 Pinia Store

**`app/stores/funcionarioStore.ts`:**
- Armazena funcionário selecionado
- Usado para passar dados entre lista e edição

### 10.3 Instalação do Pinia

```bash
npm install pinia @pinia/nuxt
```

**Adicionar ao `nuxt.config.ts`:**

```typescript
modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt']
```

### 10.4 Ajustes de UX

- Atualização automática da lista após editar/deletar
- Redirecionamento após ações
- Mensagens de feedback (toasts)
- Loading states em todas as operações
- Validação de formulários

---

## 🎯 Fluxo Completo do Sistema

### Fluxo de Login:
1. Usuário acessa `/login`
2. Preenche email e senha
3. Clica em "Entrar"
4. Sistema valida com Supabase
5. Redireciona para dashboard (`/`)

### Fluxo de Cadastro de Funcionário:
1. Dashboard → Card "Novo Cadastro"
2. Preenche formulário
3. Clica em "Salvar"
4. Sistema salva no Supabase
5. Mostra toast de sucesso
6. Reseta formulário

### Fluxo de Edição:
1. Dashboard → Card "Funcionários"
2. Lista carrega do Supabase
3. Clica em "Editar"
4. Navega para `/funcionarios/[id]`
5. Busca dados do funcionário
6. Altera campos
7. Clica em "Editar"
8. Modal de confirmação
9. Confirma → Salva no Supabase
10. Toast de sucesso
11. Redireciona para lista

### Fluxo de Deleção:
1. Na lista, clica no ícone 🗑️
2. Modal de confirmação aparece
3. Confirma → Deleta do Supabase
4. Remove da lista local
5. Toast de sucesso

---

## 🛠️ Boas Práticas Aplicadas

### 1. Componentização
- Tudo é componente reutilizável
- Nada inline nas páginas
- Props e emits bem definidos

### 2. Composables
- Lógica reutilizável separada
- Estado compartilhado
- Funções puras

### 3. TypeScript
- Tipos para todas as entidades
- Interfaces bem definidas
- Type safety

### 4. Tailwind CSS
- Cores semânticas
- Classes utilitárias
- Responsividade mobile-first

### 5. Git
- Commits semânticos
- Mensagens descritivas
- Histórico organizado

### 6. Segurança
- Proteção de rotas
- Validação de sessão
- Variáveis de ambiente

---

## 📚 Recursos Utilizados

### Documentação Oficial:
- [Nuxt 4](https://nuxt.com)
- [Vue 3](https://vuejs.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase](https://supabase.com/docs)
- [Pinia](https://pinia.vuejs.org)

### Bibliotecas:
- `@supabase/supabase-js` - Cliente Supabase
- `@nuxtjs/tailwindcss` - Integração Tailwind
- `@pinia/nuxt` - Gerenciamento de estado
- `@headlessui/vue` - Componentes acessíveis

---

## 🎨 Design System

### Cores Principais:
- **Primary (Azul)**: Botões principais, links, destaques
- **Secondary (Preto/Cinza)**: Textos, backgrounds
- **Success (Verde)**: Confirmações, sucessos
- **Error (Vermelho)**: Erros, deletar
- **Warning (Laranja)**: Avisos
- **Info (Azul claro)**: Informações

### Componentes:
- Botões com variantes
- Inputs com labels
- Dropdowns estilizados
- Modais centralizados
- Toasts no canto superior direito
- Cards com hover effects

### Animações:
- Transições suaves (0.3s)
- Hover effects (scale, opacity, colors)
- Loading spinners
- Toast slide-in
- Modal fade-in

---

## 🚀 Próximos Passos (Sugestões)

1. **Paginação** na lista de funcionários
2. **Busca e filtros** na tabela
3. **Ordenação** por colunas
4. **Exportar** dados (CSV, PDF)
5. **Upload de foto** do funcionário
6. **Histórico** de alterações
7. **Permissões** por tipo de usuário
8. **Dashboard** com gráficos e estatísticas
9. **Temas** (claro/escuro)
10. **PWA** (Progressive Web App)

---

## 📝 Notas Importantes

### Supabase:
- Desabilitar confirmação de email em desenvolvimento
- Configurar RLS (Row Level Security) em produção
- Usar variáveis de ambiente para credenciais

### Nuxt 4:
- `srcDir: 'app'` - Código dentro da pasta app
- SSR desabilitado em páginas com Pinia (`ssr: false`)
- Auto-imports de componentes e composables

### Git:
- `.env` no `.gitignore`
- Commits frequentes
- Mensagens descritivas

---

## 🎓 Conclusão

Este sistema foi desenvolvido seguindo as melhores práticas de desenvolvimento web moderno, com foco em:
- **Componentização** e reutilização
- **Tipagem** forte com TypeScript
- **UX** intuitiva e responsiva
- **Performance** e otimização
- **Segurança** e proteção de dados
- **Manutenibilidade** do código

O resultado é um sistema completo, profissional e escalável para gerenciamento de funcionários! 🎉
