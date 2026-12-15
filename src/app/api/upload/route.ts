import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-static";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "No file provided" },
        { status: 400 }
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { success: false, message: "Only image files are allowed" },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: "File size must be under 5MB" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileName = `${Date.now()}-${safeName}`;

    // 1. Prefer Supabase Storage (`tumu-media` bucket) when configured
    if (supabase) {
      try {
        const storagePath = `uploads/${fileName}`;
        const { error: uploadError } = await supabase.storage
          .from("tumu-media")
          .upload(storagePath, buffer, {
            contentType: file.type,
            upsert: false,
          });

        if (!uploadError) {
          const { data: publicData } = supabase.storage
            .from("tumu-media")
            .getPublicUrl(storagePath);
          if (publicData?.publicUrl) {
            return NextResponse.json({
              success: true,
              url: publicData.publicUrl,
            });
          }
        }
      } catch {
        // Bucket may not exist yet; fall back to local FS / base64
      }
    }

    // 2. Local filesystem fallback (dev)
    const uploadDir = path.join(process.cwd(), "public/images/tumu/uploads");
    const filePath = path.join(uploadDir, fileName);

    try {
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      fs.writeFileSync(filePath, buffer);
      return NextResponse.json({
        success: true,
        url: `/images/tumu/uploads/${fileName}`,
      });
    } catch {
      // 3. Base64 fallback for read-only serverless environments (e.g. Vercel)
      const base64 = buffer.toString("base64");
      return NextResponse.json({
        success: true,
        url: `data:${file.type};base64,${base64}`,
      });
    }
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Upload failed" },
      { status: 500 }
    );
  }
}
