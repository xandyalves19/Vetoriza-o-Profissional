import { GoogleGenAI, Type } from "@google/genai";
import { LeadData, AIAnalysis } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeProjectRequest = async (data: LeadData): Promise<AIAnalysis> => {
  const prompt = `
    Atue como um Designer Gráfico Sênior especialista em Vetorização (Redesenho de logotipos e imagens).
    
    Analise a seguinte solicitação de um cliente potencial:
    
    Cliente: ${data.name}
    Tipo de Projeto: ${data.projectType}
    Descrição do problema/imagem: "${data.description}"

    Com base nisso, forneça uma análise técnica prévia para convencer o cliente a fechar o serviço.
    
    Retorne a resposta EXATAMENTE no formato JSON abaixo:
    {
      "technicalSummary": "Explicação técnica do problema (ex: pixelização, rastreio automático ruim) e a solução (vetorização manual pen tool). Máximo 2 frases.",
      "complexity": "Baixa, Média ou Alta",
      "suggestedFormats": ["Lista de extensões, ex: AI, EPS, SVG, PDF"],
      "estimatedTurnaround": "Tempo estimado (ex: 24h, 2-3 dias)",
      "marketingHook": "Uma frase curta de impacto sobre a qualidade final (ex: 'Perfeito para corte em plotter' ou 'Escalável para outdoors')."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            technicalSummary: { type: Type.STRING },
            complexity: { type: Type.STRING },
            suggestedFormats: { type: Type.ARRAY, items: { type: Type.STRING } },
            estimatedTurnaround: { type: Type.STRING },
            marketingHook: { type: Type.STRING },
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIAnalysis;
    }
    throw new Error("Resposta vazia da IA");

  } catch (error) {
    console.error("Erro na análise:", error);
    // Fallback genérico caso a IA falhe
    return {
      technicalSummary: "Sua imagem precisa ser convertida de bitmap para vetores matemáticos para garantir qualidade infinita.",
      complexity: "Média",
      suggestedFormats: ["AI", "EPS", "PDF", "SVG"],
      estimatedTurnaround: "24 horas",
      marketingHook: "Garantia de traço manual fiel ao original."
    };
  }
};
