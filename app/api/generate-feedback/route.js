import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { db } from '/utils/db';
import { userAnswer } from '/utils/schema';

export async function POST(request) {
  try {
    const { question, userAnswer } = await request.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const model = 'gemini-2.5-flash';
    const config = {
      thinkingConfig: {
        thinkingBudget: -1,
      },
      tools: [
        {
          googleSearch: {},
        },
      ],
    };

    const feedbackPrompt = `Question: ${question}, User Answer: ${userAnswer}. Based on the question and user answer, please provide a rating for the answer and feedback as areas of improvement in just 3 to 5 lines. Respond in JSON format with 'rating' and 'feedback' fields.`;
    console.log('Feedback Prompt:', feedbackPrompt);
    
    const contents = [
      {
        role: 'user',
        parts: [
          {
            text: feedbackPrompt,
          },
        ],
      },
    ];

    const response = await ai.models.generateContentStream({
      model,
      config,
      contents,
    });

    let fullResponse = '';
    for await (const chunk of response) {
      fullResponse += chunk.text;
    }

    // Clean the response
    const cleanedResponse = fullResponse
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    const feedbackData = JSON.parse(cleanedResponse);

    return NextResponse.json({ feedback: feedbackData });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Unknown error' }, { status: 500 });
  }
}
