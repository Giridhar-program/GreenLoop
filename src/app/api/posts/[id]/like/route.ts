import { NextResponse } from 'next/server';
import { likePost, getPostById } from '@/lib/mockData';
import { POINT_VALUES } from '@/lib/pointsEngine';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { userId } = await request.json();
    if (!userId) return NextResponse.json({ error: 'userId required.' }, { status: 400 });
    const post = likePost(id, userId);
    if (!post) return NextResponse.json({ error: 'Post not found.' }, { status: 404 });
    const isNowLiked = post.likes.includes(userId);
    return NextResponse.json({ post, pointsAwarded: isNowLiked ? POINT_VALUES.post_like : 0 });
  } catch {
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
