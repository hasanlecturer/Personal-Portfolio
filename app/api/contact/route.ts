import { NextRequest, NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!name || name.length > 120) {
      return NextResponse.json(
        { error: 'Please provide a valid full name.' },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email) || email.length > 180) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }
    if (!subject || subject.length > 200) {
      return NextResponse.json(
        { error: 'Please provide a brief subject line.' },
        { status: 400 }
      );
    }
    if (!message || message.length > 4000) {
      return NextResponse.json(
        { error: 'Please include a message before submitting.' },
        { status: 400 }
      );
    }

    const referenceId = `MSG-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
