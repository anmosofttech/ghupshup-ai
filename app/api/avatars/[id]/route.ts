import { NextRequest, NextResponse } from 'next/server';
import { getAvatarById } from '@/lib/avatars';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const avatar = getAvatarById(id);

    if (!avatar) {
      return NextResponse.json(
        { error: 'Avatar not found' },
        { status: 404 }
      );
    }

    // Remove system prompt for security
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { systemPrompt, ...publicAvatar } = avatar;

    return NextResponse.json({ avatar: publicAvatar });
  } catch (error) {
    console.error('Error fetching avatar:', error);
    return NextResponse.json(
      { error: 'Failed to fetch avatar' },
      { status: 500 }
    );
  }
}

