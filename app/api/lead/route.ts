import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { attributionFields, isMissingColumnError } from '@/lib/lead-fields';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot: people never see the 'website' field. If it is filled in, a bot sent this:
    // answer "ok" so it does not retry, and save nothing.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      return NextResponse.json({ ok: true });
    }

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 200) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 20) : '';
    const problem = typeof body.problem === 'string' ? body.problem.trim().slice(0, 2000) : '';
    const source = typeof body.source === 'string' ? body.source.trim().slice(0, 300) : 'direct';
    const pageUrl = typeof body.page_url === 'string' ? body.page_url.trim().slice(0, 500) : '';
    const leadType = typeof body.lead_type === 'string' ? body.lead_type.trim().slice(0, 50) : 'form';

    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required.' }, { status: 400 });
    }
    if (body.consent !== true) {
      return NextResponse.json({ error: 'Please tick the consent box so the clinic can contact you.' }, { status: 400 });
    }

    const legacy = { name, phone, problem, source, page_url: pageUrl, lead_type: leadType };
    let { error } = await supabase.from('leads').insert({ ...legacy, ...attributionFields(body), status: 'new' });
    if (isMissingColumnError(error)) {
      ({ error } = await supabase.from('leads').insert(legacy));
    }

    if (error) {
      return NextResponse.json({ error: 'Failed to save lead.' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
