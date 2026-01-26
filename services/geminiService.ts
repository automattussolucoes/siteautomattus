
import { GoogleGenAI, Type } from "@google/genai";
import { Product, BlogPost } from "../types";

// Note: GoogleGenAI client is initialized inside each function to ensure the most up-to-date 
// API key from process.env is used, following the guidelines for Gemini 3 series models.

export const analyzeProductLink = async (url: string): Promise<{
  name: string;
  description: string;
  price: number;
  productType: string;
  imageUrl?: string;
  marketplace: 'Amazon' | 'Mercado Livre' | 'Outro';
}> => {
  // Always use the process.env.API_KEY directly in the constructor.
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API do Gemini não encontrada. Configure GEMINI_API_KEY no seu arquivo .env.");

  const ai = new GoogleGenAI({ apiKey });
  const modelName = "models/gemini-1.5-flash"; // Adicionado prefixo 'models/' para compatibilidade total
  const prompt = `Analise a URL de produto: "${url}". Extraia JSON: name, productType, price, description, imageUrl.`;

  let result: any = {
    name: "Produto Automattus",
    description: "Indicação técnica",
    price: 0,
    productType: "Automação",
    marketplace: url.includes('amazon') ? 'Amazon' : url.includes('mercadolivre') ? 'Mercado Livre' : 'Outro'
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: { responseMimeType: "application/json" }
    });
    const iaData = JSON.parse(response.text || "{}");
    result = { ...result, ...iaData };
  } catch (error) {
    console.warn("Gemini IA temporariamente indisponível, usando extração técnica redundante.");
  }

  // Lógica de Refinamento TÉCNICO (Independente da IA)
  // Amazon Fallback
  if (url.includes('amazon.com.br') || url.includes('amazon.com')) {
    const asinMatch = url.match(/\/dp\/([A-Z0-9]{10})/) || url.match(/\/gp\/product\/([A-Z0-9]{10})/);
    if (asinMatch && asinMatch[1]) {
      result.imageUrl = `https://images.amazon.com/images/P/${asinMatch[1]}.01.LZZZZZZZ.jpg`;
      result.marketplace = 'Amazon';
    }
  }

  // Mercado Livre Fallback (Busca na API pública para garantir a imagem real)
  if (url.includes('mercadolivre.com')) {
    result.marketplace = 'Mercado Livre';
    const mlbMatch = url.match(/MLB-?(\d+)/i) || url.match(/MLB(\d+)/i);
    if (mlbMatch && mlbMatch[1]) {
      try {
        const mlbId = `MLB${mlbMatch[1]}`;
        const mlResponse = await fetch(`https://api.mercadolibre.com/items/${mlbId}`);
        if (mlResponse.ok) {
          const mlData = await mlResponse.json();
          if (mlData.thumbnail || (mlData.pictures && mlData.pictures.length > 0)) {
            result.imageUrl = mlData.pictures?.[0]?.secure_url || mlData.thumbnail;
            if (!result.price || result.price === 0) result.price = mlData.price;
            if (result.name === "Produto Automattus") result.name = mlData.title;
          }
        }
      } catch (e) {
        console.warn("ML API fallback skip.");
      }
    }
  }

  return result;
};

export const generateComparisonPost = async (products: Product[]) => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API do Gemini não encontrada.");

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-1.5-pro";
  const productInfo = JSON.stringify(products.map(p => ({ name: p.name, desc: p.description, price: p.price })));

  const prompt = `
    Atue como um Especialista Tech e Redator SEO.
    Crie um artigo comparativo detalhado para blog sobre estes produtos do tipo "${products[0].productType}":
    ${productInfo}

    O artigo deve ter:
    1. Um título chamativo e otimizado para SEO.
    2. Uma introdução sobre a importância dessa categoria de produto.
    3. Uma seção para cada produto destacando Prós e Contras.
    4. Uma conclusão indicando qual é a "Escolha do Editor", o "Melhor Custo-Benefício" e o "Top de Linha".
    
    Use HTML para formatação (p, h2, h3, ul, li, strong).
    Retorne em JSON.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          excerpt: { type: Type.STRING },
          content: { type: Type.STRING },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['title', 'excerpt', 'content', 'tags']
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const generateBlogSeoData = async (title: string, content: string) => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API do Gemini não encontrada.");

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-1.5-flash";
  const response = await ai.models.generateContent({
    model,
    contents: [{ role: "user", parts: [{ text: `Title: ${title}\nContent: ${content.substring(0, 300)}... Generate SEO Meta Description and 5 tags in JSON.` }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          metaDescription: { type: Type.STRING },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      }
    }
  });
  return JSON.parse(response.text || "{}");
};

export const getGrowthStrategy = async (products: Product[], existingPosts: BlogPost[]) => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API do Gemini não encontrada.");

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-1.5-flash";
  const response = await ai.models.generateContent({
    model,
    contents: [{ role: "user", parts: [{ text: "Analise produtos e posts e sugira 3 oportunidades de conteúdo para marketing de afiliados em JSON." }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            productId: { type: Type.STRING },
            productName: { type: Type.STRING },
            priority: { type: Type.INTEGER },
            suggestedHook: { type: Type.STRING },
            reasoning: { type: Type.STRING }
          }
        }
      }
    }
  });
  return JSON.parse(response.text || "[]");
};

export const optimizePostMetadata = async (post: BlogPost) => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API do Gemini não encontrada.");

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-1.5-flash";
  const response = await ai.models.generateContent({
    model,
    contents: [{ role: "user", parts: [{ text: `Post: ${post.title}. Sugira novo título e CTA para converter mais em JSON.` }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suggestedTitle: { type: Type.STRING },
          suggestedCTA: { type: Type.STRING },
          reasoning: { type: Type.STRING }
        }
      }
    }
  });
  const result = JSON.parse(response.text || "{}");
  return {
    postId: post.id,
    originalTitle: post.title,
    suggestedTitle: result.suggestedTitle,
    originalCTA: "Comprar Agora",
    suggestedCTA: result.suggestedCTA,
    reasoning: result.reasoning
  };
};
