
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
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Chave de API não encontrada.");

  let result: any = {
    name: "Produto Automattus",
    description: "Indicação técnica",
    price: 0,
    productType: "Automação",
    marketplace: url.includes('amazon') ? 'Amazon' : url.includes('mercadolivre') ? 'Mercado Livre' : 'Outro'
  };

  try {
    // 1. Usar a API do Google PageSpeed Insights como um proxy de metadados robusto (Bypass CORS/Bot Protection)
    const psiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${apiKey}&category=performance`;
    const psiResponse = await fetch(psiUrl);
    const psiData = await psiResponse.json();

    // Extração estruturada dos metadados capturados pelo Google
    const metadata = {
      title: psiData?.lighthouseResult?.audits?.['meta-description']?.explanation?.match(/title: (.*)/)?.[1] || psiData?.id,
      description: psiData?.lighthouseResult?.audits?.['meta-description']?.explanation,
      screenshot: psiData?.lighthouseResult?.audits?.['final-screenshot']?.details?.data // Opcional, para fallback de imagem
    };

    // 2. Usar o Gemini para transformar os dados brutos do Google em um JSON limpo
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
      Com base nestes dados de metadados extraídos pelo Google: "${JSON.stringify(metadata)}"
      E nesta URL: "${url}"
      Extraia as informações do produto em JSON: name, productType, price, description, imageUrl.
      Dicas: 
      - Se for Amazon, o nome geralmente está no início do título.
      - Se não encontrar imageUrl nos metadados, tente inferir da URL.
      - O price deve ser um número.
    `;

    const response = await ai.models.generateContent({
      model: "models/gemini-1.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: { responseMimeType: "application/json" }
    });

    const iaData = JSON.parse(response.text || "{}");
    result = { ...result, ...iaData };

  } catch (error) {
    console.warn("Falha na extração Google + Gemini, usando fallbacks locais.", error);
  }

  // Refinamento de Fallback para imagens (Amazon/ML)
  if (!result.imageUrl || result.imageUrl.includes('picsum')) {
    if (url.includes('amazon')) {
      const asinMatch = url.match(/\/dp\/([A-Z0-9]{10})/) || url.match(/\/gp\/product\/([A-Z0-9]{10})/);
      if (asinMatch) result.imageUrl = `https://images.amazon.com/images/P/${asinMatch[1]}.01.LZZZZZZZ.jpg`;
    } else if (url.includes('mercadolivre')) {
      const mlbMatch = url.match(/MLB-?(\d+)/i);
      if (mlbMatch) {
        try {
          const mlResponse = await fetch(`https://api.mercadolibre.com/items/MLB${mlbMatch[1]}`);
          const mlData = await mlResponse.json();
          result.imageUrl = mlData.pictures?.[0]?.secure_url || mlData.thumbnail;
        } catch (e) { }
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
