import { NextRequest, NextResponse } from "next/server";
import { imagekit } from "@/lib/ImageKitInstance";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file found" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadResponse = await imagekit.upload({
      file: buffer,
      fileName: file.name,
      useUniqueFileName: true,
    });

    return NextResponse.json({ url: uploadResponse.url });
  } catch (error: any) {
    console.error("Server Upload Error:", error);
    return NextResponse.json(
      { error: error?.message || "ImageKit upload failed" },
      { status: 500 }
    );
  }
}