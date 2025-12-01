import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { db } from '../../../utils/db.js';
import { MockInterview } from '../../../utils/schema.js';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { useRouter } from 'next/navigation.js';


const router=useRouter

export async function POST(request) {
  try {
    const { jobPosition, jobDesc, jobExperience, questionCount } = await request.json();

    const count = parseInt(questionCount, 10);
    const finalCount = isNaN(count) || count <= 0 ? 5 : count;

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

    const prompt = "Based on the following job information: job position: " + jobPosition + ", job description: " + jobDesc + ", years of experience: " + jobExperience + ", please provide " + finalCount + " interview questions with answers. Respond ONLY with a valid JSON array of objects, each having 'question' and 'answer' fields. Do not include any extra text outside the JSON.";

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

    const response = await ai.models.generateContentStream({
      model,
      config,
      contents,
    });

    let fullResponse = '';
    for await (const chunk of response) {
      fullResponse += chunk.text;
    }

    try {
      // Clean the response by removing markdown code blocks or extra text
      const cleanedResponse = fullResponse
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

      const parsedData = JSON.parse(cleanedResponse);

      if (parsedData) {
        // Get user email from Clerk auth
        const { userId } = auth();
        let userEmail = 'unknown';
        if (userId) {
          const user = await clerkClient.users.getUser(userId);
          if (user && user.emailAddresses && user.emailAddresses.length > 0) {
            userEmail = user.emailAddresses[0].emailAddress;
          }
        }

        // Insert into database
        const resp = await db.insert(MockInterview).values({
          jsonMockResp: cleanedResponse,
          jobPosition,
          jobDesc,
          jobExperience,
          createdBy: userEmail,
          createdAt: moment().format('DD-MM-YYYY'),
          mockId: uuidv4(),
        }).returning({mockId:MockInterview.mockId});

        console.log("Inserted ID:", resp);
        if(resp)
        {
          // Removed UI state and navigation code from API route
          // setOpenDailog(false);
          // router.push('/dashboard/interview/'+resp[0]?.mockId)
        }

        return NextResponse.json({ data: parsedData, mockId: resp[0]?.mockId });
      } else {
        console.log("ERROR");
        return NextResponse.json({ error: 'No valid data to insert' }, { status: 500 });
      }
    } catch (parseError) {
      return NextResponse.json({ error: 'Invalid JSON response from AI', details: fullResponse }, { status: 500 });
    }
  } catch (error) {
    // Explicitly handle 503 errors from AI model if possible
    if (error.message && error.message.includes('503')) {
      return NextResponse.json({ error: 'The model is overloaded. Please try again later.' }, { status: 503 });
    }
    return NextResponse.json({ error: error.message || 'Unknown error' }, { status: 500 });
  }
}
