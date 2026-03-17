import { NextResponse } from 'next/server';
import { getPosts, addPost, type Post, type EcoCategory } from '@/lib/mockData';
import { calculatePostPoints, CO2_IMPACT } from '@/lib/pointsEngine';

export async function GET() {
  return NextResponse.json({ posts: getPosts() });
}

export async function POST(request: Request) {
  try {
    const { userId, userName, userAvatar, title, content, imageUrl, category, tags } = await request.json();
    if (!userId || !title || !content || !category) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }
    const points = calculatePostPoints(category, !!imageUrl, content.length);
    const co2Impact = CO2_IMPACT[category as EcoCategory] ?? 10;
    const post: Post = {
      id: `p_${Date.now()}`,
      userId,
      userName,
      userAvatar,
      title: title.trim(),
      content: content.trim(),
      imageUrl: imageUrl ?? '',
      category: category as EcoCategory,
      tags: (tags ?? []).filter(Boolean),
      pointsAwarded: points,
      co2Impact,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
      verified: false,
    };
    addPost(post);
    return NextResponse.json({ post, pointsAwarded: points }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
