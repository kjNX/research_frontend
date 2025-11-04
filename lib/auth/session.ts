import { cookies } from 'next/headers'
import { verifyToken } from './token'

export async function setSession(token: string) {
    const cookieStore = await cookies()
    cookieStore.set('session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 1 week
    });
}

export async function getSession() {
    const cookieStore = await cookies()
    const cookie = cookieStore.get('session');
    if(!cookie) return null;

    const payload = await verifyToken(cookie.value);
    return payload;
}

export async function clearSession() {
    const cookieStore = await cookies()
    cookieStore.delete('session');
}
