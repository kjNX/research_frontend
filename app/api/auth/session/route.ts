import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth/session';

export async function GET() {
    const session = await getSession();
    if (!session) {
        return NextResponse.json({ isSignedIn: false });
    }
    return NextResponse.json({ isSignedIn: true, user: session });
}
