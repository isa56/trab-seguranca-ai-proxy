# AI Proxy

Um servidor proxy que utiliza IA (Groq) para categorização semântica de URLs e validação inteligente de sites bloqueados. Desenvolvido como parte do projeto de Segurança (DCC075).

## 📋 Descrição

Este servidor Node.js fornece uma API que permite:
- **Categorização Automática**: Analisa uma lista de URLs e extrai categorias semânticas comuns
- **Validação Inteligente**: Verifica se um site pertence a categorias bloqueadas usando análise de conteúdo baseada em IA

## 🚀 Funcionalidades

### 1. Categorização de Blacklist (`/api/categorize`)
Recebe uma lista de URLs e retorna categorias semânticas identificadas pela IA (ex: Redes Sociais, Apostas, Notícias).

### 2. Validação de Site (`/api/validate`)
Analisa metadados de um site (título, URL, metadados) e determina se ele deve ser bloqueado com base nas categorias configuradas.

## 🛠️ Tecnologias

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Groq SDK** - API de IA (modelo: llama-3.1-8b-instant)
- **CORS** - Controle de acesso cross-origin
- **dotenv** - Gerenciamento de variáveis de ambiente

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd ai-proxy
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
Crie um arquivo `.env` na raiz do projeto com:
```env
GROQ_API_KEY=sua_chave_api_aqui
PORT=3000
```

## ▶️ Uso

Inicie o servidor:
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000` (ou na porta definida no `.env`).

## 🔌 API Endpoints

### POST /api/categorize

Categoriza uma lista de URLs.

**Request Body:**
```json
{
  "urls": [
    "https://facebook.com",
    "https://twitter.com",
    "https://bet365.com"
  ]
}
```

**Response:**
```json
{
  "categories": ["Redes Sociais", "Apostas"]
}
```

### POST /api/validate

Valida se um site deve ser bloqueado.

**Request Body:**
```json
{
  "pageInfo": {
    "title": "Título do Site",
    "url": "https://example.com",
    "metadata": {
      "description": "Descrição do site",
      "keywords": "palavras-chave"
    }
  },
  "categories": ["Redes Sociais", "Apostas"]
}
```

**Response:**
```json
{
  "block": true,
  "reason": "O site pertence à categoria 'Apostas'",
  "confidence": 0.95
}
```

## 🔒 Segurança

- CORS configurado para aceitar requisições apenas da extensão Chrome especificada
- API Key do Groq armazenada em variável de ambiente
- Validação de dados de entrada

## 📝 Notas de Desenvolvimento

- O modelo IA usado é `llama-3.1-8b-instant` do Groq, otimizado para respostas rápidas
- Todas as respostas da IA são forçadas ao formato JSON para consistência
- O servidor registra logs de cada requisição para facilitar debugging

## 📄 Licença

ISC
