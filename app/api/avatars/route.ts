import { NextResponse } from 'next/server';
import { avatars } from '@/lib/avatars';

export async function GET() {
  try {
    // Return all avatars (without system prompts for security)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const publicAvatars = avatars.map(({ systemPrompt, ...rest }) => rest);
    
    return NextResponse.json({
      avatars: publicAvatars,
      count: publicAvatars.length,
    });
  } catch (error) {
    console.error('Error fetching avatars:', error);
    return NextResponse.json(
      { error: 'Failed to fetch avatars' },
      { status: 500 }
    );
  }
}

