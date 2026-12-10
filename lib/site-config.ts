import { clinic, doctor, SITE_URL, phoneLabel, publicValue, DISPLAY_CLINIC_NAME, DISPLAY_DOCTOR_NAME } from '@/lib/clinic';

/**
 * Backwards-compatible view of lib/clinic.ts.
 * All values derive from the central entity source; unverified facts resolve to ''.
 * Removed (no evidence): patientsServed, googleRating, reviewCount, "MD (Homeopathy)", "15+ Years".
 */
export const siteConfig = {
  name: DISPLAY_DOCTOR_NAME,
  title: `Homeopathic Doctor in Prayagraj (Allahabad) – ${DISPLAY_DOCTOR_NAME}, ${DISPLAY_CLINIC_NAME}`,
  description: `${DISPLAY_DOCTOR_NAME} sees patients at ${DISPLAY_CLINIC_NAME}, Prayagraj (Allahabad). Learn about homeopathic consultations, what to expect, and how to contact the clinic.`,
  url: SITE_URL,
  phone: phoneLabel(),
  whatsappMessage: `Namaste ${DISPLAY_DOCTOR_NAME} ji, mujhe consultation ke baare mein jaankari chahiye.`,
  email: publicValue(clinic.email) ?? '',
  address: `${clinic.city} (${clinic.cityFormer}), ${clinic.state}, India`,
  city: clinic.city,
  state: clinic.state,
  country: 'India',
  clinicName: DISPLAY_CLINIC_NAME,
  doctorDegree: publicValue(doctor.qualification) ?? '',
  experience: publicValue(doctor.experienceYears) ?? '',
  openingHours: publicValue(clinic.hours) ?? '',
  socialLinks: {
    instagram: publicValue(clinic.instagram[0]) ?? '',
  },
};

export const DISCLAIMER =
  'Medical disclaimer: This website gives general health information. It is not a diagnosis or a substitute for an in-person medical assessment. Do not stop or change any prescribed medicine without speaking to the doctor who prescribed it. If you have severe or sudden symptoms, go to the nearest hospital emergency department or call 112.';
