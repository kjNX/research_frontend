import {NextRequest, NextResponse} from "next/server";
import {dbConnect} from "@/lib/mongoose";
import {getSession} from "@/lib/auth/session";
import Project from "@/lib/models/project";

export async function POST(req: NextRequest) {
    await dbConnect();

    const user = await getSession();
    if(!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    const { name } = await req.json();
    if(!name) return NextResponse.json({ error: 'Project name is required'}, { status: 400 })

    const project = await Project.create({
        name,
        owner: user.id
    })

    return NextResponse.json({ success: true, project }, { status: 201 });
}