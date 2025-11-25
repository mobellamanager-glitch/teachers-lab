
import { GoogleGenAI, Type } from "@google/genai";
import { LessonPlan, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Schema for the structured JSON output
const lessonPlanSchema = {
  type: Type.OBJECT,
  properties: {
    topic: { type: Type.STRING },
    gradeLevel: { type: Type.STRING },
    subject: { type: Type.STRING },
    summary: { type: Type.STRING, description: "A comprehensive summary of the lesson topic." },
    standards: { type: Type.STRING, description: "Educational standards alignment." },
    learningObjectives: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3-5 learning objectives."
    },
    quiz: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctAnswer: { type: Type.STRING }
        }
      },
      description: "A 5-question multiple choice quiz."
    },
    worksheet: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          instructions: { type: Type.STRING },
          items: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      },
      description: "A worksheet with 2 sections (e.g., Vocabulary, Critical Thinking)."
    },
    slides: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          content: { type: Type.ARRAY, items: { type: Type.STRING } },
          speakerNotes: { type: Type.STRING }
        }
      },
      description: "Content for a 5-slide presentation deck."
    },
    enrichmentResources: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          type: { type: Type.STRING, enum: ['Video', 'Article', 'Website'] },
          description: { type: Type.STRING }
        }
      },
      description: "Recommended enrichment resources."
    },
    educationalGames: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          duration: { type: Type.STRING }
        }
      },
      description: "Ideas for educational games related to the topic."
    },
    iceBreakers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          duration: { type: Type.STRING }
        }
      },
      description: "Activities to break the ice and introduce the topic."
    },
    brainstormingQuestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Questions to spark curiosity and critical thinking."
    },
    homeworkIdeas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] }
        }
      },
      description: "Creative homework assignments."
    }
  },
  required: [
    "topic", "summary", "standards", "learningObjectives", "quiz", "worksheet", 
    "slides", "enrichmentResources", "educationalGames", "iceBreakers", 
    "brainstormingQuestions", "homeworkIdeas"
  ],
};

export const generateLessonPlan = async (
  topic: string, 
  grade: string, 
  subject: string,
  language: Language,
  additionalContext?: string,
  imageBase64?: string,
  imageMimeType: string = 'image/jpeg'
): Promise<LessonPlan> => {
  try {
    const langInstruction = language === 'ar' 
      ? "IMPORTANT: GENERATE ALL CONTENT VALUES IN ARABIC. However, keep the JSON KEYS in English as per the schema." 
      : "Generate content in English.";

    let promptText = `Create a comprehensive lesson plan for a ${grade} class on the subject of ${subject}. The topic is: "${topic}".
    
    ${langInstruction}
    
    `;
    
    if (additionalContext) {
      promptText += `\n\nHere is some specific text/context to include or base the lesson on:\n${additionalContext}`;
    }
    
    if (imageBase64) {
      promptText += `\n\nI have also provided an image relevant to this lesson. Please analyze it and incorporate its visual information into the summary, quiz, or slides if relevant.`;
    }

    promptText += `\n\nInclude the following components:
    1. Lesson Summary and Standards alignment.
    2. Learning Objectives.
    3. A 5-question multiple choice quiz/assessment.
    4. A worksheet with exercises.
    5. Content for a presentation slide deck.
    6. Enrichment resources (recommendations for videos/sites).
    7. Educational game ideas.
    8. Icebreaker activities.
    9. Brainstorming/Discussion questions.
    10. Homework assignment ideas.
    
    Ensure the tone is educational and engaging.`;

    const parts: any[] = [{ text: promptText }];

    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: imageMimeType,
          data: imageBase64
        }
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: lessonPlanSchema,
        systemInstruction: "You are an expert curriculum designer. Output structured JSON data for an educational tool.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No text returned from Gemini");
    return JSON.parse(text) as LessonPlan;
  } catch (error) {
    console.error("Error generating lesson plan:", error);
    throw error;
  }
};

export const generateEducationalImage = async (prompt: string, type: 'infographic' | 'cinematic'): Promise<string> => {
  try {
    const finalPrompt = type === 'infographic' 
      ? `A clean, vector-style educational infographic explaining: ${prompt}. White background, clear icons, professional educational style, data visualization aesthetics. No text.`
      : `A cinematic, high-quality, photorealistic illustration suitable for a classroom presentation about: ${prompt}. Inspiring, detailed, correct lighting. No text.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: finalPrompt,
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};
