import { readFile } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';

const CONTENT_TYPES: Record<string, string> = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.avif': 'image/avif',
};

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  // Simulate ~80ms average image server latency
  await new Promise(r => setTimeout(r, 60 + Math.random() * 40));

  const { name } = await params;

  // Guard against path traversal — only plain filenames allowed
  if (!/^[\w-]+\.\w+$/.test(name)) {
    return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
  }

  const ext = path.extname(name).toLowerCase();
  const contentType = CONTENT_TYPES[ext];
  if (!contentType) {
    return NextResponse.json({ error: 'Unsupported file type' }, { status: 415 });
  }

  try {
    const filePath = path.join(process.cwd(), 'public', 'pizzalio', path.basename(name));
    const data = await readFile(filePath);
    return new Response(new Uint8Array(data), {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400, immutable',
        'X-Served-By': 'neon-image-api',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
}
