import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongoose";
import Project from "@/lib/models/project";
import Module from "@/lib/models/module";

export async function GET(req: Request) {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "Project ID is required" }, { status: 400 });

    const project = await Project.findById(id).lean();
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

    const modules = await Module.find({ project: id }).lean();

    return NextResponse.json({ project, modules });
}
