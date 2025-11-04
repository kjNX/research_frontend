import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 });

        if (file.type !== "application/zip" && !file.name.endsWith(".zip"))
            return NextResponse.json({ error: "Only ZIP files are allowed" }, { status: 400 });

        const uploadDir = path.join(process.cwd(), "uploads");
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

        const filePath = path.join(uploadDir, file.name);
        const arrayBuffer = await file.arrayBuffer();
        fs.writeFileSync(filePath, Buffer.from(arrayBuffer));

        return NextResponse.json({ success: true, filePath });
    } catch (err) {
        console.error("File upload error:", err);
        return NextResponse.json({ error: "Failed to upload file" }, { status: 500 });
    }
}
