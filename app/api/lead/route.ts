import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 200) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 20) : '';
    const problem = typeof body.problem === 'string' ? body.problem.trim().slice(0, 2000) : '';
    const source = typeof body.source === 'string' ? body.source.trim().slice(0, 300) : 'direct';
    const pageUrl = typeof body.page_url === 'string' ? body.page_url.trim().slice(0, 500) : '';
    const leadType = typeof body.lead_type === 'string' ? body.lead_type.trim().slice(0, 50) : 'form';

    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required.' }, { status: 400 });
    }

    const { error } = await supabase.from('leads').insert({
      name,
      phone,
      problem,
      source,
      page_url: pageUrl,
      lead_type: leadType,
    });

    if (error) {
      return NextResponse.json({ error: 'Failed to save lead.' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}
