import { GoogleGenAI } from '@google/genai';

class ChatSession {
  constructor() {
    this.ai =  new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
    this.model = 'gemini-2.5-flash';
    this.config = {
      thinkingConfig: {
        thinkingBudget: -1,
      },
      tools: [
        {
          googleSearch: {},
        },
      ],
    };
  }

  async sendMessage(prompt) {
    const contents = [
      {
        role: 'user',
        parts: [
          {
            text: prompt,
          },
        ],
      },
    ];

    const response = await this.ai.models.generateContentStream({
      model: this.model,
      config: this.config,
      contents,
    });

    let fullResponse = '';
    for await (const chunk of response) {
      fullResponse += chunk.text;
    }

    return {
      response: {
        text: () => fullResponse,
      },
    };
  }
}

export const chatSession = new ChatSession();
