import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 200) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 20) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 200) : '';
    const problem = typeof body.problem === 'string' ? body.problem.trim().slice(0, 500) : '';
    const preferredDate = typeof body.preferred_date === 'string' && body.preferred_date ? body.preferred_date : null;
    const consultationType = body.consultation_type === 'offline' ? 'offline' : 'online';
    const message = typeof body.message === 'string' ? body.message.trim().slice(0, 3000) : '';

    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required.' }, { status: 400 });
    }

    const { error } = await supabase.from('consultations').insert({
      name,
      phone,
      email,
      problem,
      preferred_date: preferredDate,
      consultation_type: consultationType,
      message,
    });

    if (error) {
      return NextResponse.json({ error: 'Failed to save booking.' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
