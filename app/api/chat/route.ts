import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { getAvatarById } from '@/lib/avatars';
import { Message } from '@/types';

function getGroqClient() {
  const apiKey = process.env.GROQ_API_KEY;
  
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not configured');
  }
  return new Groq({
    apiKey: apiKey,
  });
}

// Add CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(request: NextRequest) {
  try {
    const { avatarId, message, conversationHistory } = await request.json();

    if (!message || !avatarId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400, headers: corsHeaders }
      );
    }

    const avatar = getAvatarById(avatarId);
    if (!avatar) {
      return NextResponse.json(
        { error: 'Avatar not found' },
        { status: 404, headers: corsHeaders }
      );
    }

    const groq = getGroqClient();

    // Build conversation history for Groq
    const messages: Groq.Chat.ChatCompletionMessageParam[] = [
      {
        role: 'system',
        content: avatar.systemPrompt,
      },
    ];

    // Add conversation history (last 10 messages for context)
    if (conversationHistory && conversationHistory.length > 0) {
      conversationHistory.forEach((msg: Message) => {
        messages.push({
          role: msg.senderType === 'user' ? 'user' : 'assistant',
          content: msg.content,
        });
      });
    }

    // Add current user message
    messages.push({
      role: 'user',
      content: message,
    });

    // Adjust parameters based on avatar for optimal responses
    const maxTokens = avatarId === 'savita' ? 100 : 500; // Shorter responses for Savita
    const temperature = avatarId === 'savita' ? 0.9 : 0.8; // More creative for Savita

    // Call Groq API
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', // Fast and powerful model
      messages,
      max_tokens: maxTokens,
      temperature: temperature,
    });

    const aiResponse = completion.choices[0]?.message?.content || 
      "I'm sorry, I couldn't generate a response. Please try again.";

    return NextResponse.json(
      {
        message: aiResponse,
        avatarId,
      },
      { headers: corsHeaders }
    );
  } catch (error) {
    console.error('Error in chat API:', error);
    
    // Detailed error logging
    if (error instanceof Error) {
      console.error('Error details:', {
        message: error.message,
        stack: error.stack,
        name: error.name,
      });
    }
    
    // Handle Groq API errors
    if (error instanceof Error) {
      
      if (error.message.includes('API key') || error.message.includes('GROQ_API_KEY')) {
        return NextResponse.json(
          { error: 'Groq API key not configured. Please add GROQ_API_KEY to .env.local' },
          { status: 500, headers: corsHeaders }
        );
      }
      
      // Return actual error message for debugging
      return NextResponse.json(
        { error: `Chat API Error: ${error.message}` },
        { status: 500, headers: corsHeaders }
      );
    }

    return NextResponse.json(
      { error: 'Failed to process chat message' },
      { status: 500, headers: corsHeaders }
    );
  }
}

