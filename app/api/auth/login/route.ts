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

        const user = await User.findOne({ email });
        if(!user) return NextResponse.json(
            { error: 'Invalid credentials' },
            { status: 401 }
        )

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return NextResponse.json(
            { error: 'Invalid credentials' },
            { status: 401 }
        )

        const token = await mkToken({ id: user.id, email: user.email })
        await setSession(token)

        return NextResponse.json({
            message: 'Login successful',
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
