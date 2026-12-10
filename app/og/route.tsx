import { ImageResponse } from 'next/server';

export const runtime = 'edge';

const GREEN = '#15803d';
const DEFAULT_TITLE = 'Dr Adnan Ahmad – Homeopathy Doctor in Prayagraj (Allahabad)';

/** Dynamic share image (1200x630): page title + Dr Adnan Ahmad's photo. Use via lib/og.ts. */
const FONT_URL = 'https://cdn.jsdelivr.net/npm/@fontsource/inter@5/files/';
async function font(weight: number): Promise<ArrayBuffer | null> {
  try {
    const r = await fetch(`${FONT_URL}inter-latin-${weight}-normal.woff`);
    return r.ok ? await r.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  let title = (searchParams.get('title') || DEFAULT_TITLE).slice(0, 110);
  // The built-in font has no Devanagari; fall back to the English title for Hindi pages.
  if (/[^\u0000-ɏ‐-‧]/.test(title)) title = DEFAULT_TITLE;
  const tag = (searchParams.get('tag') || 'German Homoeopathic Clinic').slice(0, 40);
  const photo = new URL('/images/dr-adnan-face.jpg', req.url).toString();
  const size = title.length > 70 ? 50 : title.length > 45 ? 58 : 66;

  const [w800, w500] = await Promise.all([font(800), font(500)]);
  const fonts = [
    ...(w800 ? [{ name: 'Inter', data: w800, weight: 800 as const, style: 'normal' as const }] : []),
    ...(w500 ? [{ name: 'Inter', data: w500, weight: 500 as const, style: 'normal' as const }] : []),
  ];

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f0fdf4', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}>
        <div style={{ width: 22, height: '100%', background: GREEN, display: 'flex' }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '56px 48px 52px 56px' }}>
          <div style={{ display: 'flex' }}>
            <div style={{ display: 'flex', background: GREEN, color: 'white', fontSize: 26, fontWeight: 800, padding: '10px 22px', borderRadius: 999 }}>{tag}</div>
          </div>
          <div style={{ display: 'flex', fontSize: size, fontWeight: 800, color: '#052e16', lineHeight: 1.15 }}>{title}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 800, color: GREEN }}>Dr Adnan Ahmad</div>
            <div style={{ display: 'flex', fontSize: 26, color: '#374151', marginTop: 6 }}>German Homoeopathic Clinic · Prayagraj (Allahabad)</div>
          </div>
        </div>
        <div style={{ width: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingRight: 48 }}>
          <div style={{ display: 'flex', width: 340, height: 340, borderRadius: 999, background: GREEN, alignItems: 'center', justifyContent: 'center' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} width={316} height={316} style={{ borderRadius: 999 }} alt="" />
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, ...(fonts.length ? { fonts } : {}), headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800, immutable' } }
  );
}
