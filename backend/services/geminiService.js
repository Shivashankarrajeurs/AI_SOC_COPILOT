import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export const analyzeSecurityData = async (normalizedData) => {
    //console.log(process.env.GEMINI_API_KEY);
    const prompt = `
You are an expert SOC (Security Operations Center) Analyst.

Analyze the following security data.

Return ONLY valid JSON.

Security Data:

${JSON.stringify(normalizedData, null, 2)}

Return JSON in exactly this format:

{
  "attack":"",
  "severity":"",
  "confidence":0,
  "summary":"",
  "recommendations":[]
}
`;
 
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });
    const cleanedText = response.text
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

//    console.log(response.text)
//    return response.text;

    const analysis = JSON.parse(cleanedText);

    return analysis;

};