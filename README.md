# Sistema de Gerenciamento de Limpeza Predial

Um aplicativo completo para gerenciar a limpeza compartilhada de um condomínio com escala obrigatória, notificações automáticas e rastreamento de tarefas.

## 🎯 Funcionalidades Principais

### 1. Sistema de Autenticação
- Cadastro de moradores
- Login seguro com JWT
- Recuperação de senha
- Diferentes níveis de acesso (Morador e Administrador)
- Sessões autenticadas

### 2. Agenda de Limpeza
- Painel administrativo para definir responsabilidades
- Configuração de semana, data limite e frequência
- Calendário mensal visual
- Edição de escalas
- Reatribuição de responsabilidades

### 3. Sistema de Notificações
- Notificações de início de semana
- Lembretes de proximidade de vencimento
- Avisos de atraso
- Suporte para: sistema interno, email e push notifications

### 4. Registro de Limpeza
- Upload de fotos da limpeza
- Adição de observações
- Confirmação de conclusão
- Registro automático: nome, data, horário, semana

### 5. Sistema de Status
- Pendente
- Em andamento
- Concluído
- Atrasado
- Rejeitado

### 6. Histórico Completo
- Registro de todas as limpezas
- Fotos enviadas
- Filtros por morador, semana, mês, status
- Relatórios detalhados

### 7. Painel Administrativo
- Aprovação/Rejeição de registros
- Gerenciamento de moradores
- Visualização de relatórios
- Identificação de moradores atrasados

### 8. Dashboard Inteligente
- Próximo responsável
- Limpezas pendentes
- Contagem de tarefas concluídas
- Moradores mais ativos
- Gráficos semanais/mensais

## 🛠️ Stack Tecnológico

### Frontend
- **React** - Interface de usuário
- **HTML5 & CSS3** - Estrutura e estilo
- **JavaScript (ES6+)** - Lógica
- **Axios** - Cliente HTTP
- **Zustand/Context API** - Gerenciamento de estado
- **React Router** - Roteamento
- **Chart.js/Recharts** - Gráficos

### Backend
- **Node.js** - Runtime
- **Express.js** - Framework web
- **MongoDB** - Banco de dados
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticação
- **Bcrypt** - Hash de senhas
- **Multer** - Upload de arquivos
- **Nodemailer** - Envio de emails

### Outras Tecnologias
- **Firebase Storage** ou **AWS S3** - Armazenamento de imagens
- **CORS** - Segurança de requisições
- **Dotenv** - Variáveis de ambiente

## 📁 Estrutura do Projeto

```
limpeza-predial/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── services/
│   │   ├── config/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── .env.example
└── README.md
```

## 🚀 Instalação

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Configurar variáveis de ambiente
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Configurar URL da API
npm start
```

## 🔐 Variáveis de Ambiente

Veja `.env.example` em cada pasta para as variáveis necessárias.

## 📝 Desenvolvimento

- Design responsivo e otimizado para celular
- Modo escuro implementado
- Animações suaves
- Suporte para usuários idosos (UI/UX acessível)
- Cards modernos e minimalista

## 📄 Licença

Todos os direitos reservados.
