/**
 * CENTRAL CLINIC & DOCTOR ENTITY SOURCE
 * -------------------------------------
 * Every phone number, address, timing, credential and branch shown on the
 * website must come from this file. Do not hardcode these values elsewhere.
 *
 * Verification statuses:
 *  - 'verified'  : confirmed by the clinic owner with evidence (see FACT_VERIFICATION_CHECKLIST.md)
 *  - 'reported'  : supplied by the owner in the project brief, not yet confirmed with evidence
 *  - 'pending'   : unknown / needs to be collected
 *
 * Only 'verified' facts are rendered publicly or placed in structured data.
 * To publish a fact: confirm it, set status to 'verified', record the evidence.
 */

export type FactStatus = 'verified' | 'reported' | 'pending';

export interface Fact<T> {
  value: T;
  status: FactStatus;
  /** Where the value came from / how it was verified */
  source: string;
}

export function isPublic<T>(fact: Fact<T>): boolean {
  return fact.status === 'verified' && fact.value !== null && fact.value !== '' && fact.value !== undefined;
}

export function publicValue<T>(fact: Fact<T>): T | null {
  return isPublic(fact) ? fact.value : null;
}

export interface Branch {
  id: string;
  label: string;
  locality: string;
  landmark: string;
  address: Fact<string>;
  phone: Fact<string>;
  hours: Fact<string>;
  mapUrl: Fact<string>;
  /** Exact map coordinates from the Google Maps listing (only when the listing is verified) */
  geo?: { lat: number; lng: number };
  /** Branch is open and staffed — must be 'verified' before a branch page is indexed */
  active: Fact<boolean>;
}

export const SITE_URL = 'https://besthomeopathydoctorinallahabad.com';

export const clinic = {
  name: {
    value: 'German Homoeopathic Clinic',
    status: 'reported',
    source: 'Owner brief 2026-12-09; matches Justdial and IDBF listing names. Bajaj Finserv Health lists "German homeopathic clinic".',
  } as Fact<string>,
  /** Accepted spelling variants: used for search-variant mapping only, never as alternative public names */
  nameVariants: ['German Homeopathic Clinic', 'German Homoeo Clinic'],
  city: 'Prayagraj',
  cityFormer: 'Allahabad',
  state: 'Uttar Pradesh',
  country: 'IN',
  phone: {
    value: '+91 88089 00768',
    status: 'verified',
    source: 'Confirmed by the owner 2026-12-10 (master brief, Part 1: "Use this exact phone number everywhere"). Same number on the Google Maps listing (088089 00768).',
  } as Fact<string>,
  whatsapp: {
    value: '+91 88089 00768',
    status: 'verified',
    source: 'Confirmed by the owner 2026-12-10 (master brief, Part 1: "WhatsApp: +918808900768").',
  } as Fact<string>,
  email: { value: '', status: 'pending', source: 'Not supplied.' } as Fact<string>,
  hours: { value: '', status: 'pending', source: 'Not supplied. Old site config said Mon–Sat 10–7 with no evidence.' } as Fact<string>,
  consultationFee: {
    value: '',
    status: 'pending',
    source: 'Not supplied. A third-party listing (Bajaj Finserv Health) shows "from ₹200" — not confirmed by clinic.',
  } as Fact<string>,
  onlineConsultation: {
    value: true,
    status: 'reported',
    source: 'Brief: "offline and online, subject to actual availability and legal permissions". Telemedicine permitted for registered homoeopaths under CCH Telemedicine Practice Guidelines (2020) — confirm doctor follows them.',
  } as Fact<boolean>,
  instagram: [
    { value: 'https://www.instagram.com/germanhomoeo579/', status: 'reported', source: 'Owner brief' },
    { value: 'https://www.instagram.com/german_homeopath_clinic/', status: 'reported', source: 'Owner brief' },
  ] as Fact<string>[],
  listings: [
    { value: 'https://www.justdial.com/Allahabad/German-Homeopathic-Clinic-Second-Branch-Ponghat-Pul-Mundera-Singh-Market/0532PX532-X532-180529181745-H2Q6_BZDET', status: 'reported', source: 'Owner brief' },
    { value: 'https://prayagraj.idbf.in/4137124/german-homoeopathic-clinic', status: 'reported', source: 'Owner brief' },
  ] as Fact<string>[],
  /**
   * Clinic locations. The owner named two (master brief 2026-12-10): Mundera and Kareli.
   * Dhoomanganj (GR World, Kandhaipur Mod) from the first brief is not listed any more, so it is inactive.
   */
  branches: [
    {
      id: 'mundera',
      label: 'Mundera clinic',
      locality: 'Mundera',
      landmark: 'Ponghat Pul, Grand Trunk Road',
      address: {
        value: '34/2, Grand Trunk Road, Ponghat Pul, Mundera, Prayagraj, Uttar Pradesh 211011, India',
        status: 'verified',
        source: 'Confirmed by the owner 2026-12-10 (master brief, Part 1). Google Maps listing "German Homoeopathic Clinic" shows 34/2, Grand Trunk Rd, Ponghat Pul, Shamim Market Colony, Mundera, Prayagraj 211011 (checked 2026-12-11).',
      },
      phone: { value: '+91 88089 00768', status: 'verified', source: 'Owner: one phone for both locations' },
      hours: { value: '', status: 'pending', source: 'Not supplied' },
      mapUrl: {
        value: 'https://maps.app.goo.gl/1UBaWgT8Dj4Bz1eU8',
        status: 'verified',
        source: 'Owner supplied this link as "Kareli", but it opens the Mundera listing (place 0x399accc4003f69d3:0x2d687b3946f8ed79, plus code CQX2+CG). Checked 2026-12-11.',
      },
      geo: { lat: 25.4485964, lng: 81.7512533 },
      active: { value: true, status: 'verified', source: 'Owner brief 2026-12-10 and Google Maps listing' },
    },
    {
      id: 'kareli',
      label: 'Kareli clinic',
      locality: 'Kareli',
      landmark: '',
      address: {
        value: '',
        status: 'pending',
        source: 'Owner says there is a Kareli clinic. The Maps link given for it opens the Mundera listing, so the Kareli address is not known yet. Never guess it.',
      },
      phone: { value: '+91 88089 00768', status: 'verified', source: 'Owner: one phone for both locations' },
      hours: { value: '', status: 'pending', source: 'Not supplied' },
      mapUrl: { value: '', status: 'pending', source: 'Need the Google Maps link for the Kareli listing itself' },
      active: { value: true, status: 'verified', source: 'Owner brief 2026-12-10 names Kareli as Location 2' },
    },
    {
      id: 'dhoomanganj',
      label: 'Dhoomanganj (GR World, Kandhaipur Mod)',
      locality: 'Dhoomanganj',
      landmark: 'Kandhaipur Mod, GR World',
      address: { value: 'GR World, Kandhaipur Mod, Dhoomanganj, Prayagraj', status: 'reported', source: 'First owner brief 2026-12-09' },
      phone: { value: '', status: 'pending', source: 'Not supplied per branch' },
      hours: { value: '', status: 'pending', source: 'Not supplied' },
      mapUrl: { value: '', status: 'pending', source: 'Need Google Maps place link' },
      active: { value: false, status: 'reported', source: 'Not in the master brief of 2026-12-10, which names only Mundera and Kareli' },
    },
  ] as Branch[],
};

export const doctor = {
  name: { value: 'Dr Adnan Ahmad', status: 'reported', source: 'Owner brief' } as Fact<string>,
  qualification: {
    value: 'BHMS',
    status: 'reported',
    source: 'Owner brief ("Qualification reported: BHMS"); Bajaj Finserv Health profile also says BHMS. Old site claimed "MD (Homeopathy)" — removed, no evidence.',
  } as Fact<string>,
  institution: { value: 'Govt. Homoeopathic Medical College', status: 'reported', source: 'Self-reported in Instagram bio of @germanhomoeo579 ("BHMS (Govt. Homoeopathic Medical College)"), seen 2026-12-10. College name/city not stated; needs degree certificate.' } as Fact<string>,
  registration: { value: '', status: 'pending', source: 'Need registration number and register (UP State Board / Central Register of Homoeopathy)' } as Fact<string>,
  experienceYears: {
    value: '',
    status: 'pending',
    source: 'CONFLICT: brief says ~12 years; Bajaj Finserv Health says 7 years; old site said 15+. Needs evidence (registration date).',
  } as Fact<string>,
  languages: { value: 'Hindi, Urdu, English', status: 'pending', source: 'Assumed; confirm' } as Fact<string>,
};

/** Public display name: shown even while 'reported', because it is the site's own identity (not a claim). */
export const DISPLAY_CLINIC_NAME = clinic.name.value;
export const DISPLAY_DOCTOR_NAME = doctor.name.value;

/** Phone/WhatsApp links fall back to on-site forms until the number is verified. */
export function telHref(): string {
  const p = publicValue(clinic.phone);
  return p ? `tel:${p.replace(/[^\d+]/g, '')}` : '/contact';
}

export function phoneLabel(): string {
  return publicValue(clinic.phone) ?? 'Contact the clinic';
}

export function waHref(message: string): string {
  const w = publicValue(clinic.whatsapp);
  if (!w) return '/consultation';
  return `https://wa.me/${w.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export function hasVerifiedPhone(): boolean {
  return isPublic(clinic.phone);
}

export function hasVerifiedWhatsapp(): boolean {
  return isPublic(clinic.whatsapp);
}

/** Locations the owner says are open (address may still be pending). Order: Mundera, Kareli. */
export function clinicLocations(): Branch[] {
  return clinic.branches.filter((b) => isPublic(b.active) && b.active.value);
}

/** Google Maps embed for one location, only when its address is verified. Uses the listing's own place query, never a city-centred map. */
export function mapEmbedSrc(b: Branch): string | null {
  if (!isPublic(b.address) || !b.geo) return null;
  const q = encodeURIComponent(`${clinic.name.value}, ${b.address.value}`);
  return `https://maps.google.com/maps?q=${q}&ll=${b.geo.lat},${b.geo.lng}&z=16&output=embed`;
}

export function directionsHref(b: Branch): string | null {
  if (!isPublic(b.address)) return null;
  if (b.geo) return `https://www.google.com/maps/dir/?api=1&destination=${b.geo.lat},${b.geo.lng}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.address.value)}`;
}

export function verifiedBranches(): Branch[] {
  return clinic.branches.filter((b) => isPublic(b.active) && b.active.value && isPublic(b.address));
}
