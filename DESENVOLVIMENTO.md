# Guia de Desenvolvimento

## Pré-requisitos

- Node.js 14+ 
- MongoDB local ou Atlas
- Git

## Setup Inicial

### 1. Backend Setup

```bash
cd backend
npm install
```

Crie o arquivo `.env`:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/limpeza-predial
JWT_SECRET=seu_super_secret_jwt_key_aqui
```

Para iniciar o backend em modo desenvolvimento:
```bash
npm run dev
```

O servidor rodará em `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Crie o arquivo `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

Para iniciar o frontend:
```bash
npm start
```

O app rodará em `http://localhost:3000`

## Estrutura do Projeto

### Backend (`/backend/src`)
- **models/** - Esquemas MongoDB (Resident, Scale, CleaningRecord, Notification)
- **controllers/** - Lógica de negócio (auth, scale, cleaning records, admin, dashboard)
- **routes/** - Definição de endpoints
- **middlewares/** - Autenticação e autorização
- **services/** - Serviços utilitários
- **config/** - Configurações da aplicação

### Frontend (`/frontend/src`)
- **components/** - Componentes reutilizáveis (Layout, ProtectedRoute)
- **pages/** - Páginas principais (Dashboard, Scale, CleaningRecords, etc)
- **services/** - Cliente API com Axios
- **store/** - Gerenciamento de estado com Zustand
- **styles/** - CSS global
- **utils/** - Funções auxiliares

## Principais Endpoints da API

### Autenticação
- `POST /api/auth/register` - Cadastro
- `POST /api/auth/login` - Login
- `GET /api/auth/verify` - Verificar token

### Escalas
- `GET /api/scale/current` - Escala atual
- `GET /api/scale/list` - Listar escalas
- `GET /api/scale/next` - Próximo responsável
- `POST /api/scale` - Criar escala (admin)
- `PUT /api/scale/:id` - Editar escala (admin)
- `DELETE /api/scale/:id` - Deletar escala (admin)

### Registros de Limpeza
- `POST /api/cleaning-records` - Criar registro
- `GET /api/cleaning-records` - Listar registros
- `GET /api/cleaning-records/:id` - Obter detalhes
- `POST /api/cleaning-records/:id/photos` - Upload de fotos
- `POST /api/cleaning-records/:id/confirm` - Confirmar limpeza
- `PUT /api/cleaning-records/:id/approve` - Aprovar (admin)
- `PUT /api/cleaning-records/:id/reject` - Rejeitar (admin)

### Dashboard
- `GET /api/dashboard` - Dados gerais
- `GET /api/dashboard/charts/weekly` - Gráfico semanal
- `GET /api/dashboard/charts/monthly` - Gráfico mensal
- `GET /api/dashboard/late-residents` - Moradores atrasados

### Admin
- `GET /api/admin/residents/list` - Listar moradores
- `PUT /api/admin/residents/:id/promote` - Promover a admin
- `PUT /api/admin/residents/:id/deactivate` - Desativar morador
- `PUT /api/admin/residents/:id/activate` - Ativar morador
- `DELETE /api/admin/records/:id` - Deletar registro
- `PUT /api/admin/scales/:scaleId/reassign` - Reatribuir escala
- `GET /api/admin/reports/general` - Relatório geral

## Funcionalidades Implementadas

✅ Autenticação com JWT
✅ Modelo de Dados (Resident, Scale, CleaningRecord, Notification)
✅ Controllers para todas as principais funcionalidades
✅ Rotas API completas
✅ Frontend com React
✅ Layout responsivo com dark mode
✅ Páginas principais
✅ Gerenciamento de estado com Zustand
✅ Cliente API com Axios

## Próximas Implementações

- [ ] Sistema de upload de fotos (Firebase/AWS S3)
- [ ] Notificações automáticas (Email, Push)
- [ ] Recuperação de senha
- [ ] Gráficos interativos
- [ ] Filtros avançados no histórico
- [ ] Relatórios em PDF
- [ ] Testes automatizados
- [ ] Deploy em produção

## Stack Tecnológico

**Frontend:**
- React 18
- React Router 6
- Zustand
- Axios
- React Icons
- CSS3

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- Bcrypt

## Dicas de Desenvolvimento

1. Sempre rodar ambos os servidores (backend e frontend) simultaneamente
2. Use as variáveis de ambiente para configurações sensíveis
3. Testar com Postman ou Insomnia para verificar endpoints
4. Fazer commits pequenos e descritivos
5. Manter o código limpo e bem comentado

## Troubleshooting

### Erro: CORS bloqueando requisições
- Verifique se o backend está respondendo em `http://localhost:5000`
- Confirme que o `CORS_ORIGIN` está configurado corretamente

### Erro: Conexão com MongoDB recusada
- Verifique se o MongoDB está rodando localmente
- Ou configure `MONGODB_URI` com sua URL do MongoDB Atlas

### Erro: Token inválido após login
- Limpe o localStorage do navegador
- Verifique se `JWT_SECRET` está configurado

## Documentação Adicional

Consulte os arquivos README.md principais e o código comentado para mais detalhes sobre cada funcionalidade.
