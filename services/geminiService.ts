
import { GoogleGenAI, Type } from "@google/genai";
import { Product, BlogPost } from "../types";

// Note: GoogleGenAI client is initialized inside each function to ensure the most up-to-date 
// API key from process.env is used, following the guidelines for Gemini 3 series models.

export const analyzeProductLink = async (url: string): Promise<{
  name: string;
  description: string;
  price: number;
  productType: string;
  marketplace: 'Amazon' | 'Mercado Livre' | 'Outro';
}> => {
  // Always use the process.env.API_KEY directly in the constructor.
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API do Gemini não encontrada. Configure GEMINI_API_KEY no seu arquivo .env.");

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-2.5-flash";
  const prompt = `URL: "${url}". Gere JSON: name (modelo completo), productType (categoria ex: Cadeira Ergonômica), marketplace, price, description.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            price: { type: Type.NUMBER },
            productType: { type: Type.STRING },
            marketplace: { type: Type.STRING, enum: ['Amazon', 'Mercado Livre', 'Outro'] }
          },
          required: ['name', 'description', 'price', 'productType', 'marketplace']
        }
      }
    });
    // Correctly access text as a property, not a method.
    return JSON.parse(response.text || "{}");
  } catch (error) {
    throw error;
  }
};

export const generateComparisonPost = async (products: Product[]) => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API do Gemini não encontrada.");

  const ai = new GoogleGenAI({ apiKey });
  const model = "gemini-2.5-pro";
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
  const model = "gemini-2.5-flash";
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
  const model = "gemini-2.5-flash";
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
  const model = "gemini-2.5-flash";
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
