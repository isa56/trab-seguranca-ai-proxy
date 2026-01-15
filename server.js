import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';

dotenv.config();

const GROQ_MODEL = 'llama-3.1-8b-instant';
const app = express();

// Mantendo sua restrição de segurança da extensão
app.use(cors({ origin: 'chrome-extension://nfgpojpdmppaadmnbahpbcnbjipdodpp' }));
app.use(express.json());

// Inicialização do Groq
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

/**
 * ROTA 1: Categorizar a Blacklist
 */
app.post('/api/categorize', async (req, res) => {
  try {
    const { urls } = req.body;
    console.log(`[Categorize] Processando ${urls.length} URLs...`);

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "Você é um classificador de conteúdo. Sua tarefa é analisar uma lista de URLs e extrair categorias semânticas comuns. Responda APENAS com um objeto JSON contendo um array 'categories'."
        },
        {
          role: "user",
          content: `Analise estas URLs e extraia categorias (ex: Redes Sociais, Apostas, Notícias): ${urls.join(", ")}`
        }
      ],
      model: GROQ_MODEL, // Modelo ultra rápido
      response_format: { type: "json_object" } // Garante resposta em JSON
    });

    const content = JSON.parse(chatCompletion.choices[0].message.content);
    res.json(content);
  } catch (error) {
    console.error("Erro no Groq (Categorize):", error);
    res.status(500).json({ error: "Falha ao categorizar blacklist" });
  }
});

/**
 * ROTA 2: Validar Site
 */
app.post('/api/validate', async (req, res) => {
  try {
    const { pageInfo, categories } = req.body;
    console.log(`[Validate] Analisando site: ${pageInfo.url}`);

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "Você é um assistente de segurança web. Sua tarefa é verificar se um site pertence a determinadas categorias bloqueadas. Responda APENAS em JSON."
        },
        {
          role: "user",
          content: `
            Categorias Bloqueadas: ${categories.join(", ")}
            Dados do Site Atual:
            - Título: ${pageInfo.title}
            - URL: ${pageInfo.url}
            - Metadados: ${JSON.stringify(pageInfo.metadata)}

            Este site se encaixa em alguma das categorias bloqueadas? 
            Responda no formato: {"block": boolean, "reason": "string", "confidence": float}`
        }
      ],
      model: GROQ_MODEL,
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(chatCompletion.choices[0].message.content);
    res.json(result);
  } catch (error) {
    console.error("Erro no Groq (Validate):", error);
    res.status(500).json({ error: "Erro na validação semântica" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy rodando na porta ${PORT}`));
