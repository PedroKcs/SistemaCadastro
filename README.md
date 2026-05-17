# Sistema de Cadastro de Funcionários

Sistema completo de gerenciamento de funcionários desenvolvido com Nuxt 4, Vue 3, Tailwind CSS e Supabase.

## 🚀 Tecnologias

- **Nuxt 4.4.4** - Framework Vue.js
- **Vue 3.5.34** - Framework JavaScript
- **Tailwind CSS v4** - Framework CSS
- **Supabase** - Backend as a Service (Autenticação + Banco de dados)
- **Pinia** - Gerenciamento de estado
- **TypeScript** - Tipagem estática

## 📋 Funcionalidades

- ✅ Dashboard com cards de módulos
- ✅ Autenticação de usuários (Login/Registro)
- ✅ Proteção de rotas
- ✅ CRUD completo de funcionários
- ✅ Sistema de notificações (Toast)
- ✅ Modais de confirmação
- ✅ Botão de voltar animado
- ✅ Design responsivo

## ⚙️ Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com suas credenciais do Supabase:

```env
SUPABASE_URL=sua_url_do_supabase
SUPABASE_KEY=sua_chave_publica_do_supabase
```

**Como obter as credenciais:**
1. Acesse [supabase.com](https://supabase.com)
2. Crie um novo projeto ou acesse um existente
3. Vá em `Settings` → `API`
4. Copie a `URL` e a `anon/public key`

### 2. Criar Tabela no Supabase

Execute o seguinte SQL no editor SQL do Supabase:

```sql
create table public.funcionarios (
  id integer generated always as identity not null,
  nome character varying(150) not null,
  cargo character varying(100) not null,
  endereco text null,
  email text null,
  salario numeric(10, 2) not null,
  constraint funcionarios_pkey primary key (id),
  constraint funcionarios_email_key unique (email)
) TABLESPACE pg_default;
```

### 3. Desabilitar RLS (Row Level Security)

Para facilitar o desenvolvimento, desabilite o RLS na tabela:

1. No Supabase, vá em `Authentication` → `Policies`
2. Selecione a tabela `funcionarios`
3. Desabilite o RLS ou crie políticas públicas

### 4. Dados de Exemplo (Opcional)

Insira alguns funcionários de exemplo:

```sql
INSERT INTO funcionarios (nome, cargo, endereco, email, salario)
VALUES
  ('Fernanda Lima', 'Recursos Humanos', 'Rua Amazonas, 210 - Centro', 'fernanda.lima@email.com', 3900.00),
  ('Ricardo Mendes', 'Supervisor Operacional', 'Av. Brasil, 780 - Bela Vista', 'ricardo.mendes@email.com', 4700.00),
  ('Patrícia Gomes', 'Contadora', 'Rua Maranhão, 56 - Jardim Primavera', 'patricia.gomes@email.com', 5100.00),
  ('Lucas Ferreira', 'Técnico de TI', 'Rua São Paulo, 333 - Vila Nova', 'lucas.ferreira@email.com', 3200.00),
  ('Juliana Costa', 'Recepcionista', 'Av. Beira Rio, 145 - Centro', 'juliana.costa@email.com', 2100.00);
```

## 🛠️ Instalação

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build de produção
npm run preview
```

## 📁 Estrutura do Projeto

```
app/
├── assets/          # CSS global
├── components/      # Componentes Vue reutilizáveis
├── composables/     # Composables Vue (lógica reutilizável)
├── layouts/         # Layouts da aplicação
├── pages/           # Páginas/Rotas
├── stores/          # Stores Pinia
└── types/           # Tipos TypeScript
```

## 🎨 Paleta de Cores

O sistema utiliza cores semânticas definidas no Tailwind:

- **Primary**: #1E88E5 (Azul)
- **Secondary**: #0F0F0F (Preto)
- **Success**: #4CAF50 (Verde)
- **Error**: #F44336 (Vermelho)
- **Warning**: #FF9800 (Laranja)
- **Info**: #03A9F4 (Azul claro)

## 📝 Rotas

- `/` - Dashboard
- `/login` - Login/Registro
- `/funcionarios` - Lista de funcionários
- `/funcionarios/[id]` - Editar funcionário
- `/NovoCadastro` - Cadastrar novo funcionário

## 🔐 Autenticação

O sistema usa Supabase Auth para autenticação. Para criar um usuário:

1. Acesse `/login`
2. Clique em "Criar Conta"
3. Preencha email e senha
4. Faça login

**Nota:** Por padrão, o Supabase requer confirmação de email. Para desenvolvimento, desabilite isso em:
`Authentication` → `Settings` → `Email Auth` → Desmarque "Enable email confirmations"

## 📦 Dependências Principais

```json
{
  "@nuxtjs/tailwindcss": "^6.12.2",
  "@pinia/nuxt": "^0.9.0",
  "@supabase/supabase-js": "^2.49.2",
  "nuxt": "^4.4.4",
  "pinia": "^2.3.0",
  "tailwindcss": "^4.1.0",
  "vue": "^3.5.34"
}
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com ❤️ usando Nuxt 4 e Supabase
