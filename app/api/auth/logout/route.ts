import { NextResponse } from 'next/server';
import { clearSession } from '@/lib/auth/session';

export async function POST() {
    try {
        await clearSession();
        return NextResponse.json({ message: 'Logged out successfully' });
    } catch (err) {
        console.error('Logout error:', err);
        return NextResponse.json({ error: 'Logout failed' }, { status: 500 });
    }
}