# Exemplos de Requisições da API

## Autenticação

### Registrar novo morador
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "(11) 99999-9999",
  "apartment": "101",
  "password": "senha123",
  "passwordConfirm": "senha123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Cadastro realizado com sucesso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "resident": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "João Silva",
    "email": "joao@example.com",
    "apartment": "101",
    "role": "morador"
  }
}
```

### Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "joao@example.com",
  "password": "senha123"
}
```

### Verificar Token
```bash
GET http://localhost:5000/api/auth/verify
Authorization: Bearer {token}
```

---

## Escalas de Limpeza

### Listar todas as escalas
```bash
GET http://localhost:5000/api/scale/list
```

**Query Parameters:**
- `week=1` - Filtrar por semana
- `year=2024` - Filtrar por ano
- `resident=507f1f77bcf86cd799439011` - Filtrar por morador

### Obter escala atual
```bash
GET http://localhost:5000/api/scale/current
```

### Obter próximo responsável
```bash
GET http://localhost:5000/api/scale/next
```

### Criar escala (Admin)
```bash
POST http://localhost:5000/api/scale
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "week": 1,
  "year": 2024,
  "resident": "507f1f77bcf86cd799439011",
  "startDate": "2024-01-01",
  "endDate": "2024-01-07",
  "frequency": "semanal",
  "areas": ["escadas", "corredor", "área comum"]
}
```

### Editar escala (Admin)
```bash
PUT http://localhost:5000/api/scale/{id}
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "resident": "507f1f77bcf86cd799439011",
  "startDate": "2024-01-01",
  "endDate": "2024-01-07",
  "status": "ativo"
}
```

### Deletar escala (Admin)
```bash
DELETE http://localhost:5000/api/scale/{id}
Authorization: Bearer {admin_token}
```

---

## Registros de Limpeza

### Criar registro
```bash
POST http://localhost:5000/api/cleaning-records
Authorization: Bearer {token}
Content-Type: application/json

{
  "scale": "507f1f77bcf86cd799439011",
  "week": 1,
  "year": 2024
}
```

### Listar registros com filtros
```bash
GET http://localhost:5000/api/cleaning-records?status=concluído&page=1&limit=10
```

**Query Parameters:**
- `resident={id}` - Filtrar por morador
- `week={number}` - Filtrar por semana
- `year={number}` - Filtrar por ano
- `status={status}` - Filtrar por status (pendente, em-andamento, concluído, atrasado, rejeitado)
- `page={number}` - Número da página
- `limit={number}` - Itens por página

### Obter detalhes do registro
```bash
GET http://localhost:5000/api/cleaning-records/{id}
```

### Upload de fotos
```bash
POST http://localhost:5000/api/cleaning-records/{id}/photos
Authorization: Bearer {token}
Content-Type: multipart/form-data

[Body: Arquivo(s) com chave "photos"]
```

### Confirmar limpeza
```bash
POST http://localhost:5000/api/cleaning-records/{id}/confirm
Authorization: Bearer {token}
Content-Type: application/json

{
  "observations": "Tudo limpo perfeitamente",
  "confirmationText": "Confirmo que realizei a limpeza das escadas."
}
```

### Aprovar registro (Admin)
```bash
PUT http://localhost:5000/api/cleaning-records/{id}/approve
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "notes": "Excelente trabalho!"
}
```

### Rejeitar registro (Admin)
```bash
PUT http://localhost:5000/api/cleaning-records/{id}/reject
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "notes": "Não atendeu aos padrões de limpeza"
}
```

---

## Dashboard

### Obter dados do dashboard
```bash
GET http://localhost:5000/api/dashboard
```

**Response:**
```json
{
  "success": true,
  "data": {
    "nextResponsible": { /* ... */ },
    "stats": {
      "pending": 5,
      "completed": 12,
      "late": 2,
      "week": {
        "total": 4,
        "completed": 3,
        "pending": 1,
        "late": 0
      }
    },
    "activeResidents": [ /* ... */ ]
  }
}
```

### Gráfico semanal
```bash
GET http://localhost:5000/api/dashboard/charts/weekly
```

### Gráfico mensal
```bash
GET http://localhost:5000/api/dashboard/charts/monthly?month=1&year=2024
```

### Moradores com atraso
```bash
GET http://localhost:5000/api/dashboard/late-residents
```

---

## Moradores

### Listar todos os moradores
```bash
GET http://localhost:5000/api/residents
Authorization: Bearer {token}
```

### Obter morador por ID
```bash
GET http://localhost:5000/api/residents/{id}
Authorization: Bearer {token}
```

---

## Administração

### Listar moradores (Admin)
```bash
GET http://localhost:5000/api/admin/residents/list?role=morador&page=1&limit=10
Authorization: Bearer {admin_token}
```

**Query Parameters:**
- `role=morador` ou `role=admin`
- `isActive=true` ou `isActive=false`
- `page={number}`
- `limit={number}`

### Promover a Admin
```bash
PUT http://localhost:5000/api/admin/residents/{id}/promote
Authorization: Bearer {admin_token}
```

### Desativar morador
```bash
PUT http://localhost:5000/api/admin/residents/{id}/deactivate
Authorization: Bearer {admin_token}
```

### Ativar morador
```bash
PUT http://localhost:5000/api/admin/residents/{id}/activate
Authorization: Bearer {admin_token}
```

### Deletar registro de limpeza
```bash
DELETE http://localhost:5000/api/admin/records/{id}
Authorization: Bearer {admin_token}
```

### Reatribuir escala
```bash
PUT http://localhost:5000/api/admin/scales/{scaleId}/reassign
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "newResident": "507f1f77bcf86cd799439011"
}
```

### Relatório geral
```bash
GET http://localhost:5000/api/admin/reports/general?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer {admin_token}
```

---

## Notas Importantes

1. **Autenticação**: Todos os endpoints protegidos requerem o header `Authorization: Bearer {token}`
2. **Admin**: Endpoints com `(Admin)` só podem ser acessados por usuários com role `admin`
3. **CORS**: Certifique-se que o frontend está na origem permitida
4. **Content-Type**: Use `application/json` para JSON, `multipart/form-data` para uploads
5. **Códigos de Status**:
   - `200`: Sucesso
   - `201`: Criado
   - `400`: Erro de validação
   - `401`: Não autenticado
   - `403`: Não autorizado
   - `404`: Não encontrado
   - `500`: Erro do servidor

## Teste Rápido com cURL

```bash
# Registrar
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"João","email":"joao@test.com","apartment":"101","password":"123456","passwordConfirm":"123456"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"joao@test.com","password":"123456"}'

# Dashboard
curl -H "Authorization: Bearer {token}" \
  http://localhost:5000/api/dashboard
```
