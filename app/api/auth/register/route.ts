import {NextRequest, NextResponse} from "next/server";
import bcrypt from 'bcryptjs'
import { dbConnect } from "@/lib/mongoose";
import User from "@/lib/models/user";
import {mkToken} from "@/lib/auth/token";
import {setSession} from "@/lib/auth/session";

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const { email, password } = await req.json();

        if(!email || !password) return NextResponse.json(
            { error: 'Missing email or password' },
            { status: 400 }
        )

        const existing = await User.findOne({ email });
        if(existing) return NextResponse.json(
            { error: 'User already exists' },
            { status: 400 }
        )

        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({ email, password: hashed })

        const token = await mkToken({ id: user.id, email: user.email })
        await setSession(token)

        return NextResponse.json({
            message: 'Registration successful',
            user: { id: user.id, email: user.email }
        })
    } catch(error) {
        console.error(error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
