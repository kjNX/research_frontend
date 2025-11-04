import { NextResponse } from 'next/server';
import Project from '@/lib/models/project';
import {dbConnect} from "@/lib/mongoose";
import {getSession} from "@/lib/auth/session";

export async function GET() {
    try {
        await dbConnect();

        const user = await getSession();
        if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

        const projects = await Project.find({ owner: user.id }).lean();

        return NextResponse.json({ projects });
    } catch (error) {
        console.error('Error fetching projects:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}