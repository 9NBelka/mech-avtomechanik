
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDiagnosticReport = async (photos: string[], initialNotes: string) => {
  const ai = getAI();
  const prompt = `Ви професійний автомеханік. Проаналізуйте ці нотатки діагностики: "${initialNotes}". 
  Створіть короткий, структурований звіт для клієнта українською мовою. 
  Вкажіть: 1. Основна проблема. 2. Рекомендовані роботи. 3. Терміновість (1-10).`;

  const parts = [
    { text: prompt },
    ...photos.map(p => ({
      inlineData: {
        mimeType: 'image/jpeg',
        data: p.split(',')[1]
      }
    }))
  ];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Не вдалося згенерувати звіт автоматично. Будь ласка, введіть дані вручну.";
  }
};

export const analyzeDamage = async (photoBase64: string) => {
  const ai = getAI();
  const prompt = "Опишіть пошкодження на цьому фото автомобіля українською мовою. Будьте технічно точними, але зрозумілими для клієнта.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: photoBase64.split(',')[1] } },
          { text: prompt }
        ]
      }
    });
    return response.text;
  } catch (error) {
    return "Помилка аналізу зображення.";
  }
};
