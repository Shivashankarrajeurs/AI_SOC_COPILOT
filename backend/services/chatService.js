import { GoogleGenAI } from "@google/genai";
import { searchKnowledge } from "./vectorSearchService.js";



const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export const askGemini = async (
    report,
    question
) => {

    const searchQuery = `
Attack: ${report.attack}
Summary: ${report.summary}
Question: ${question}
`;

const knowledge = await searchKnowledge(searchQuery);

const knowledgeContext = knowledge
    .map(doc => `
Title: ${doc.title}

Category: ${doc.category}

Content:
${doc.chunk}
`)
    .join("\n\n----------------------\n\n");

    const prompt = `
You are an experienced SOC (Security Operations Center) Analyst.

You have two sources of information:

1. The analyzed security report.
2. Retrieved cybersecurity knowledge from the organization's knowledge base.

Always use the retrieved knowledge if it is relevant to the user's question.

If the knowledge is not relevant, answer using the report.

If neither the report nor the retrieved knowledge contains the answer, clearly state that you don't have enough information.

Never make up facts.

--------------------------------------------------

SECURITY REPORT

Attack:
${report.attack}

Severity:
${report.severity}

Confidence:
${report.confidence}

Summary:
${report.summary}

Recommendations:
${report.recommendations.join("\n")}

--------------------------------------------------

RETRIEVED KNOWLEDGE

${knowledgeContext || "No relevant knowledge found."}

--------------------------------------------------

USER QUESTION

${question}

--------------------------------------------------

Instructions

- Answer in simple language.
- Use bullet points where appropriate.
- Mention MITRE techniques if they are present in the retrieved knowledge.
- Base your answer only on the report and the retrieved knowledge.
`;

    const response =
    await ai.models.generateContent({

        model:"gemini-2.5-flash",

        contents:prompt

    });
   console.log(response.text);
    return response.text;

};