# 🚀 Guia Rápido de Desenvolvimento

## 5 Minutos para Começar

```bash
# 1. Backend setup
cd backend
npm install
echo "PORT=5000" > .env
echo "MONGODB_URI=mongodb://localhost:27017/limpeza-predial" >> .env
echo "JWT_SECRET=dev-secret-key-change-in-prod" >> .env
npm run dev

# 2. Frontend (em outro terminal)
cd frontend
npm install
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
npm start

# 3. Abrir browser
# http://localhost:3000
```

---

## Criar Conta de Teste

```bash
# Usar o formulário em http://localhost:3000/register
# Ou via cURL:

curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Teste",
    "email": "joao@test.com",
    "apartment": "101",
    "password": "123456",
    "passwordConfirm": "123456"
  }'
```

---

## Criar Escala (Admin)

### 1. Promover a Admin via MongoDB

```javascript
// No MongoDB Compass ou shell
db.residents.updateOne(
  { email: "joao@test.com" },
  { $set: { role: "admin" } }
)
```

### 2. Criar escala via API

```bash
curl -X POST http://localhost:5000/api/scale \
  -H "Authorization: Bearer seu_token" \
  -H "Content-Type: application/json" \
  -d '{
    "week": 1,
    "year": 2024,
    "resident": "seu_resident_id",
    "startDate": "2024-01-01",
    "endDate": "2024-01-07",
    "areas": ["escadas", "corredor"]
  }'
```

---

## Adicionar Nova Feature: Passo a Passo

### Exemplo: Adicionar Campo "Comentário" ao Registro de Limpeza

#### 1. Backend - Atualizar Model

**Arquivo: `backend/src/models/CleaningRecord.js`**
```javascript
// Adicione após "observations":
comments: [{
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resident'
  },
  text: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
}]
```

#### 2. Backend - Atualizar Controller

**Arquivo: `backend/src/controllers/cleaningRecordController.js`**
```javascript
// Adicione nova função
const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    const record = await CleaningRecord.findByIdAndUpdate(
      id,
      {
        $push: {
          comments: {
            author: req.user.id,
            text
          }
        }
      },
      { new: true }
    ).populate('comments.author', 'name');

    res.status(200).json({
      success: true,
      comments: record.comments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = {
  // ... existing
  addComment
};
```

#### 3. Backend - Atualizar Route

**Arquivo: `backend/src/routes/cleaningRecord.js`**
```javascript
const { addComment } = require('../controllers/cleaningRecordController');

// Adicione antes do export:
router.post('/:id/comments', authenticate, addComment);
```

#### 4. Frontend - Atualizar API Service

**Arquivo: `frontend/src/services/api.js`**
```javascript
export const cleaningRecordService = {
  // ... existing
  addComment: (id, text) => api.post(`/cleaning-records/${id}/comments`, { text })
};
```

#### 5. Frontend - Adicionar ao Componente

**Arquivo: `frontend/src/pages/CleaningRecords.js`**
```javascript
const [newComment, setNewComment] = useState('');

const handleAddComment = async (recordId) => {
  try {
    await cleaningRecordService.addComment(recordId, newComment);
    setNewComment('');
    // Recarregar registros
    fetchRecords();
  } catch (error) {
    console.error('Erro ao adicionar comentário:', error);
  }
};

// No JSX:
<div>
  <textarea 
    value={newComment} 
    onChange={(e) => setNewComment(e.target.value)}
    placeholder="Adicione um comentário..."
  />
  <button onClick={() => handleAddComment(record._id)}>
    Enviar Comentário
  </button>
</div>
```

---

## Estrutura para Adicionar Novos Endpoints

### 1. Crie o arquivo na estrutura correta

```
backend/src/
├── models/MyModel.js          # Se precisar novo modelo
├── controllers/myController.js # Lógica
├── routes/myRoutes.js         # Endpoints
```

### 2. Template de Model

```javascript
const mongoose = require('mongoose');

const mySchema = new mongoose.Schema({
  name: String,
  // seus campos
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MyModel', mySchema);
```

### 3. Template de Controller

```javascript
const MyModel = require('../models/MyModel');

const create = async (req, res) => {
  try {
    const item = new MyModel(req.body);
    await item.save();
    res.status(201).json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const list = async (req, res) => {
  try {
    const items = await MyModel.find();
    res.status(200).json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { create, list };
```

### 4. Template de Route

```javascript
const express = require('express');
const { authenticate, authorize } = require('../middlewares/auth');
const { create, list } = require('../controllers/myController');

const router = express.Router();

router.post('/', authenticate, create);
router.get('/', list);

module.exports = router;
```

### 5. Registre a rota em server.js

```javascript
const myRoutes = require('./routes/myRoutes');
app.use('/api/my-resource', myRoutes);
```

---

## Comandos Úteis

```bash
# Reiniciar backend
npm run dev

# Limpar node_modules e reinstalar
rm -rf node_modules package-lock.json && npm install

# Verificar porta em uso
lsof -i :5000  # Linux/Mac
netstat -ano | findstr :5000  # Windows

# Visualizar logs MongoDB local
mongod --dbpath ./data --logpath ./logs/mongo.log

# Parar servidor
Ctrl + C
```

---

## Debugging

### Backend - Adicionar Logs

```javascript
// No seu controller:
console.log('Dados recebidos:', req.body);
console.log('Usuário:', req.user);
console.error('Erro:', error);
```

### Frontend - React DevTools

1. Instale extensão Chrome: React Developer Tools
2. Inspecione componentes em `Components` tab
3. Veja state em tempo real

### Testar API com Postman

1. Baixe Postman
2. Crie collection
3. Adicione requests
4. Use ambiente para variáveis

---

## Dicas de Produtividade

### 1. Use aliases para comandos
```bash
# .bashrc ou .zshrc
alias dcdev="cd backend && npm run dev"
alias fcdev="cd frontend && npm start"
```

### 2. Hot Reload

- **Backend**: Já configurado com `nodemon`
- **Frontend**: React já faz HMR automático
- Salve arquivo = Recarrega automático

### 3. Debug no VS Code

Crie `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Backend",
      "skipFiles": ["<node_internals>/**"],
      "program": "${workspaceFolder}/backend/src/server.js",
      "env": { "NODE_ENV": "development" }
    }
  ]
}
```

### 4. Organizar Branches Git

```bash
git checkout -b feature/upload-fotos
git checkout -b fix/validation-bug
git checkout -b docs/api-examples
```

---

## Common Issues & Soluções

### "CORS error"
```javascript
// Verifique backend/src/server.js
app.use(cors());
// Adicione URL do frontend se necessário:
app.use(cors({ origin: 'http://localhost:3000' }));
```

### "Cannot GET /api/endpoint"
- Verifica se endpoint está registrado em server.js
- Verifica se rota está escrita corretamente
- Teste com curl primeiro

### "Token expired"
```bash
# Limpe localStorage
localStorage.clear()
# Faça login novamente
```

### MongoDB connection refused
```bash
# Inicie MongoDB
mongod
# Ou use MongoDB Atlas:
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
```

---

## Performance Tips

### Backend
1. Adicione índices às queries frequentes
2. Use `.select()` para retornar apenas campos necessários
3. Implemente cache com Redis
4. Use pagination nos resultados

### Frontend
1. Lazy load rotas com `React.lazy()`
2. Memorize componentes com `React.memo()`
3. Use `useMemo` e `useCallback`
4. Lazy load imagens

---

## Testing Rápido

### Testar um endpoint

```bash
# GET
curl http://localhost:5000/api/dashboard

# POST
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123"}'

# Com headers
curl -H "Authorization: Bearer token_aqui" \
  http://localhost:5000/api/scale
```

---

## Proximos Passos Sugeridos

1. **Upload de Fotos** (1-2 horas)
   - Integre Firebase Storage
   - Teste upload de arquivo

2. **Notificações Email** (2-3 horas)
   - Configure Nodemailer
   - Envie email ao criar escala

3. **Gráficos** (1-2 horas)
   - Instale Recharts
   - Implemente gráficos no dashboard

4. **Testes** (3-4 horas)
   - Configure Jest
   - Escreva testes básicos

5. **Deploy** (1-2 horas)
   - Siga DEPLOYMENT.md
   - Deploy no Heroku/Vercel

---

## Recursos Recomendados

- **JavaScript**: [MDN Web Docs](https://developer.mozilla.org)
- **React**: [React Docs](https://react.dev)
- **Express**: [Express.js](https://expressjs.com)
- **MongoDB**: [Mongoose Docs](https://mongoosejs.com)
- **Design**: [Material Design](https://material.io)

---

**Happy Coding! 🚀**

Qualquer dúvida, verifique os arquivos de documentação.
