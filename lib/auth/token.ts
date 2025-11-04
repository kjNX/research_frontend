import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET || '0xdeadbeet')
const alg = 'HS256';

export async function mkToken(payload: any, expiresIn = '7d') {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg })
        .setExpirationTime(expiresIn)
        .setIssuedAt()
        .sign(secret)
}

export async function verifyToken(token: string) {
    try {
        const { payload } = await jwtVerify(token, secret);
        return payload;
    } catch { return null; }
}
