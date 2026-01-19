# 🤖 Assistente WhatsApp IA - SaaS Multi-tenant

Sistema SaaS completo para gerenciamento de assistentes de WhatsApp com Inteligência Artificial, construído com Next.js 14, TypeScript, Tailwind CSS e Supabase.

## 📋 Índice

- [Características](#características)
- [Arquitetura](#arquitetura)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração do Supabase](#configuração-do-supabase)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Roles e Permissões](#roles-e-permissões)
- [Deploy](#deploy)
- [Contribuindo](#contribuindo)

## ✨ Características

### Multi-tenant com 4 níveis de acesso
- **Admin Global**: Acesso total ao sistema
- **Parceiro**: Gerencia múltiplas empresas
- **Cliente Admin**: Gerencia sua empresa
- **Cliente User**: Acessa apenas recursos básicos

### Funcionalidades Core
- ✅ Autenticação e autorização com Supabase Auth
- ✅ Row Level Security (RLS) para segurança de dados
- ✅ Dashboard personalizado por role
- ✅ Gestão de conversas e mensagens WhatsApp
- ✅ Sistema de planos e assinaturas
- ✅ Interface moderna e responsiva
- ✅ TypeScript para type-safety
- ✅ Middleware de proteção de rotas

## 🏗️ Arquitetura

### Stack Tecnológico
```
Frontend: Next.js 14 (App Router) + TypeScript + Tailwind CSS
Backend: Supabase (PostgreSQL + Auth + Storage)
Deployment: Vercel (recomendado)
```

### Fluxo de Autenticação
```
1. Usuário faz login → Supabase Auth valida credenciais
2. Sistema busca role na tabela `perfis`
3. Middleware valida sessão e permissões
4. Redirecionamento baseado no role:
   - admin_global → /admin
   - parceiro → /parceiro
   - cliente_admin/cliente_user → /dashboard
```

## 📦 Pré-requisitos

- Node.js 18+ e npm 9+
- Conta no [Supabase](https://supabase.com)
- Git

## 🚀 Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/assistente-whatsapp-ia.git
cd assistente-whatsapp-ia
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
```bash
cp .env.example .env.local
```

Edite `.env.local` com suas credenciais do Supabase:
```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
```

### 4. Execute o projeto
```bash
npm run dev
```

Acesse: http://localhost:3000

## 🗄️ Configuração do Supabase

### 1. Crie um novo projeto no Supabase
- Acesse [supabase.com](https://supabase.com)
- Crie um novo projeto
- Aguarde a criação (1-2 minutos)

### 2. Execute o script SQL
- Vá para SQL Editor no painel do Supabase
- Copie todo o conteúdo de `schema.sql`
- Execute o script (isso criará todas as tabelas, policies e triggers)

### 3. Obtenha as credenciais
- Vá para Project Settings > API
- Copie:
  - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
  - anon/public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 4. Verifique a criação das tabelas
Execute no SQL Editor:
```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';
```

Você deve ver:
- planos
- parceiros
- empresas
- perfis
- conversas
- mensagens

### 5. Crie usuários de teste (opcional)

#### Admin Global
```sql
-- Primeiro, crie o usuário no Supabase Auth (via Dashboard ou API)
-- Depois, atualize o role:
UPDATE perfis 
SET role = 'admin_global', 
    parceiro_id = NULL, 
    empresa_id = NULL
WHERE id = 'ID_DO_USUARIO_AUTH';
```

#### Parceiro
```sql
-- Crie um registro de parceiro
INSERT INTO parceiros (nome, email) 
VALUES ('Parceiro Teste', 'parceiro@teste.com')
RETURNING id;

-- Atualize o perfil do usuário
UPDATE perfis 
SET role = 'parceiro', 
    parceiro_id = 'ID_DO_PARCEIRO',
    empresa_id = NULL
WHERE id = 'ID_DO_USUARIO_AUTH';
```

#### Cliente
```sql
-- Crie uma empresa
INSERT INTO empresas (nome, email, parceiro_id, plano_id) 
VALUES ('Empresa Teste', 'empresa@teste.com', 'ID_PARCEIRO', 'ID_PLANO')
RETURNING id;

-- Atualize o perfil do usuário
UPDATE perfis 
SET role = 'cliente_admin', 
    empresa_id = 'ID_DA_EMPRESA',
    parceiro_id = NULL
WHERE id = 'ID_DO_USUARIO_AUTH';
```

## 📁 Estrutura do Projeto

```
assistente-whatsapp-ia/
├── app/
│   ├── login/
│   │   └── page.tsx          # Página de login
│   ├── admin/                # Dashboard admin global
│   ├── parceiro/             # Dashboard parceiro
│   ├── dashboard/            # Dashboard cliente
│   ├── layout.tsx            # Layout raiz
│   └── globals.css           # Estilos globais
├── lib/
│   ├── supabase.ts           # Cliente Supabase
│   ├── database.types.ts     # Tipos TypeScript do DB
│   └── auth.ts               # Funções de autenticação
├── middleware.ts             # Proteção de rotas
├── schema.sql                # Script SQL completo
├── .env.example              # Exemplo de variáveis
└── package.json
```

## 🔐 Roles e Permissões

### Admin Global
- Acesso total ao sistema
- Gerencia todos os planos, parceiros e empresas
- Visualiza todas as conversas e mensagens

### Parceiro
- Gerencia apenas suas empresas vinculadas
- Cria e edita empresas sob sua responsabilidade
- Visualiza conversas das empresas vinculadas
- Recebe comissão configurável

### Cliente Admin
- Gerencia apenas sua empresa
- Acesso completo a conversas e mensagens
- Configura WhatsApp e IA
- Gerencia usuários da empresa

### Cliente User
- Acesso somente leitura
- Visualiza conversas da empresa
- Pode criar mensagens

## 🎨 Customização

### Alterar cores do tema
Edite `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: '#10b981',  // Verde
      secondary: '#3b82f6', // Azul
    }
  }
}
```

### Adicionar novos campos ao perfil
1. Atualize `schema.sql` (tabela `perfis`)
2. Execute a migração no Supabase
3. Atualize `lib/database.types.ts`
4. Regenere tipos: `npm run supabase:types`

## 🚢 Deploy

### Vercel (Recomendado)
```bash
# Instale a CLI do Vercel
npm i -g vercel

# Execute o deploy
vercel

# Configure as variáveis de ambiente no dashboard
```

### Variáveis de ambiente no Vercel
Adicione no dashboard:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 📊 Próximos Passos

1. **Integração WhatsApp**
   - Conectar API WhatsApp Business
   - Implementar webhook para receber mensagens
   - Sistema de envio de mensagens

2. **IA/LLM**
   - Integração com OpenAI/Anthropic
   - Treinamento personalizado por empresa
   - Respostas automáticas inteligentes

3. **Dashboards**
   - Criar páginas de administração
   - Gráficos e relatórios
   - Gestão de usuários

4. **Funcionalidades Extras**
   - Sistema de pagamentos (Stripe)
   - Notificações em tempo real
   - Exportação de conversas
   - API pública

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:
1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT.

## 🆘 Suporte

Para dúvidas ou problemas:
- Abra uma [Issue](https://github.com/seu-usuario/assistente-whatsapp-ia/issues)
- Entre em contato: suporte@seudominio.com

---

Desenvolvido com ❤️ usando Next.js e Supabase
