# Deploy e Produção

## Checklist Pré-Produção

- [ ] Variáveis de ambiente configuradas
- [ ] Banco de dados MongoDB setup em produção
- [ ] CORS configurado corretamente
- [ ] HTTPS habilitado
- [ ] JWT_SECRET alterado para chave segura
- [ ] Rate limiting implementado
- [ ] Validação de entrada robusta
- [ ] Testes automatizados passando
- [ ] Backup de dados configurado
- [ ] Logs de erro configurados

## Variáveis de Ambiente para Produção

### Backend (.env)

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/limpeza-predial
JWT_SECRET=use-a-very-secure-random-string-here-change-this
CORS_ORIGIN=https://seu-dominio.com

# Email para notificações
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=seu-email@gmail.com
EMAIL_PASSWORD=sua-senha-app

# Firebase Storage
FIREBASE_API_KEY=sua-chave
FIREBASE_PROJECT_ID=seu-projeto
FIREBASE_STORAGE_BUCKET=seu-bucket.appspot.com

# AWS S3 (opcional)
AWS_ACCESS_KEY_ID=sua-chave
AWS_SECRET_ACCESS_KEY=seu-secret
AWS_S3_BUCKET=seu-bucket
AWS_REGION=us-east-1
```

### Frontend (.env)

```env
REACT_APP_API_URL=https://api.seu-dominio.com
REACT_APP_FIREBASE_API_KEY=sua-chave
REACT_APP_FIREBASE_PROJECT_ID=seu-projeto
REACT_APP_FIREBASE_STORAGE_BUCKET=seu-bucket.appspot.com
```

## Deploy no Heroku (Backend)

### 1. Instalação do CLI

```bash
npm install -g heroku
heroku login
```

### 2. Criar aplicação

```bash
cd backend
heroku create seu-app-name
```

### 3. Adicionar variáveis de ambiente

```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=sua-chave-segura
heroku config:set MONGODB_URI=sua-url-mongodb
heroku config:set CORS_ORIGIN=https://seu-frontend.com
```

### 4. Deploy

```bash
git push heroku main
# ou
git push heroku master
```

### 5. Ver logs

```bash
heroku logs --tail
```

## Deploy no Vercel (Frontend)

### 1. Conectar repositório

- Acesse [vercel.com](https://vercel.com)
- Clique "Import Project"
- Conecte seu repositório GitHub
- Selecione a pasta `frontend`

### 2. Configurar variáveis de ambiente

No dashboard do Vercel:
1. Vá para Settings → Environment Variables
2. Adicione `REACT_APP_API_URL` com a URL do seu backend
3. Deploy

### 3. Deploy automático

Cada push para a branch `main` fará deploy automático.

## Deploy via Docker

### Dockerfile Backend

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["node", "src/server.js"]
```

### Dockerfile Frontend

```dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  mongo:
    image: mongo:5.0
    volumes:
      - mongo_data:/data/db
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: senha

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      NODE_ENV: production
      MONGODB_URI: mongodb://admin:senha@mongo:27017/limpeza-predial
      JWT_SECRET: sua-chave-segura
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    environment:
      REACT_APP_API_URL: http://backend:5000/api

volumes:
  mongo_data:
```

## Otimizações de Performance

### Backend

1. **Caching**: Implementar Redis para cache de queries frequentes
2. **Compressão**: Usar middleware gzip
3. **Índices MongoDB**: Adicionar índices às queries frequentes
4. **Rate Limiting**: Implementar rate limiting com express-rate-limit
5. **Validação**: Validar entrada com express-validator

### Frontend

1. **Code Splitting**: Implementar lazy loading de rotas
2. **Minificação**: Usar build otimizado
3. **CDN**: Servir assets via CDN
4. **Service Worker**: Implementar PWA com cache
5. **Image Optimization**: Compactar e otimizar imagens

## Monitoramento e Logging

### Backend

```javascript
// Adicionar ao server.js
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).json({ message: 'Erro interno' });
});
```

### Frontend

Implementar erro tracking com Sentry:

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://xxx@xxx.ingest.sentry.io/xxx",
  environment: "production"
});

export default Sentry.withProfiler(App);
```

## Segurança

### HTTPS

- Obter certificado SSL (Let's Encrypt, Cloudflare)
- Redirecionar HTTP → HTTPS
- Habilitar HSTS

### Proteção contra Ataques

1. **SQL Injection**: Usar MongoDB (documentos, não SQL)
2. **XSS**: React sanitiza automaticamente
3. **CSRF**: Usar tokens
4. **Brute Force**: Rate limiting no login
5. **DDoS**: Usar Cloudflare ou similar

### Headers de Segurança

```javascript
const helmet = require('helmet');
app.use(helmet());
```

## Backup e Disaster Recovery

### MongoDB Atlas

1. Configurar backups automáticos
2. Replicação entre regiões
3. Snapshots periódicos

### Plano de Contingência

- Documentar procedimento de restore
- Testar restore periodicamente
- Manter backups off-site

## Escalabilidade

### Horizontal

1. **Load Balancer**: Nginx, AWS ALB
2. **Múltiplas Instâncias**: Backend replicado
3. **Cache Distribuído**: Redis Cluster
4. **CDN**: Cloudflare para frontend

### Vertical

1. **Database Sharding**: Se crescer muito
2. **Elasticsearch**: Para buscas complexas
3. **Microserviços**: Se aplicação ficar muito grande

## Monitoramento Contínuo

- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Performance Monitoring**: New Relic, Datadog
- **Error Tracking**: Sentry, Rollbar
- **Log Management**: CloudWatch, ELK Stack

## Custo Estimado

| Serviço | Plano | Custo/Mês |
|---------|-------|----------|
| Heroku Backend | Hobby → Standard | $7-50 |
| Vercel Frontend | Hobby → Pro | $0-25 |
| MongoDB Atlas | M0 → M10 | $0-100 |
| Total | - | $7-175 |

## Comandos Úteis de Deploy

```bash
# Build frontend
npm run build

# Testar build local
npm install -g serve
serve -s build

# Deploy via git
git add .
git commit -m "Deploy production"
git push origin main

# Ver status de deployment
heroku status
vercel deployment list
```

## Troubleshooting Comum

### 500 Error em Produção
- Verificar logs: `heroku logs --tail`
- Testar endpoints com Postman
- Verificar variáveis de ambiente

### Frontend não conecta ao Backend
- Verificar CORS_ORIGIN
- Verificar `REACT_APP_API_URL`
- Testar com curl

### Banco de dados lento
- Adicionar índices
- Implementar caching
- Considerar read replicas

## Suporte e Manutenção

- Responder issues dos usuários
- Monitorar performance
- Atualizar dependências regularmente
- Fazer backups regulares
- Revisar logs de erro

## Contato para Issues

- Email: admin@seu-dominio.com
- Discord/Slack: link do servidor
- Issues no GitHub
