import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { attributionFields, isMissingColumnError } from '@/lib/lead-fields';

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

    if (body.consent !== true) {
      return NextResponse.json({ error: 'Please tick the consent box so the clinic can contact you.' }, { status: 400 });
    }

    // Honest state for the form: nothing can be saved until the database keys are added.
    if (!isSupabaseConfigured()) {
      return NextResponse.json({ code: 'not_configured', error: 'Online requests are not switched on yet.' }, { status: 503 });
    }

    const legacy = { name, phone, email, problem, preferred_date: preferredDate, consultation_type: consultationType, message };
    const extra = {
      ...attributionFields(body),
      preferred_branch: typeof body.preferred_branch === 'string' ? body.preferred_branch.slice(0, 40) : '',
      preferred_language: typeof body.preferred_language === 'string' ? body.preferred_language.slice(0, 10) : '',
      page_url: typeof body.page_url === 'string' ? body.page_url.slice(0, 300) : '',
    };
    let { error } = await supabase.from('consultations').insert({ ...legacy, ...extra });
    if (isMissingColumnError(error)) {
      ({ error } = await supabase.from('consultations').insert(legacy));
    }

    if (error) {
      return NextResponse.json({ error: 'Failed to save booking.' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
