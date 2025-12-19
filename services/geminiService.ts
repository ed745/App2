
import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

export const getFinancialAdvice = async (transactions: Transaction[], currency: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const summary = transactions.map(t => `${t.date}: ${t.type} ${t.amount} ${currency} - ${t.category} (${t.description})`).join('\n');

  const prompt = `
    Como un asesor financiero experto, analiza el siguiente historial de transacciones de un usuario.
    El usuario usa la moneda: ${currency}.
    
    Transacciones:
    ${summary}
    
    Proporciona un reporte conciso que incluya:
    1. Resumen de salud financiera.
    2. Destaca actividades de ahorro logradas.
    3. Identifica gastos excesivos o innecesarios.
    4. Proporciona 3 consejos prácticos para el próximo mes.
    
    Responde en formato Markdown, amigable y motivador.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini advice error:", error);
    return "No se pudo generar el consejo en este momento. Intenta registrar más transacciones.";
  }
};
