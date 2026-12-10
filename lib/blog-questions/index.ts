import type { QuestionPost } from './types';
import { basicsPosts } from './basics';
import { medicinePosts } from './medicines';
import { safetyPosts } from './safety';
import { familyPosts } from './family';
import { conditionPosts } from './conditions';
import { hindiPosts } from './hindi';
import { videoPosts } from './video-posts';
import { POST_SEO, LOCAL_SECTION } from './seo';
import { DEEP } from './deep';

export { DEEP } from './deep';
export { POST_CLIPS, type Clip } from './clips';

export { POST_SEO } from './seo';

export type { QuestionPost } from './types';

export const questionPosts: QuestionPost[] = [
  ...basicsPosts,
  ...medicinePosts,
  ...safetyPosts,
  ...familyPosts,
  ...conditionPosts,
  ...hindiPosts,
  ...videoPosts,
];

const FOOTER_EN = `
## Before you decide
- Keep taking any medicine your doctor has prescribed. Do not stop or change it without asking them.
- Tell every doctor you see about all the medicines you take, including homeopathic, Ayurvedic and herbal ones.
- Emergency signs such as chest pain, severe breathlessness, fainting, heavy bleeding or a fit need hospital care now: call 112.

This article is general information, not a diagnosis or prescription.`;

const FOOTER_HI = `
## निर्णय लेने से पहले
- डॉक्टर की दी हुई दवा जारी रखें। उनसे पूछे बिना बंद न करें और न बदलें।
- हर डॉक्टर को अपनी सारी दवाओं के बारे में बताएं, होम्योपैथिक, आयुर्वेदिक और जड़ी-बूटी वाली भी।
- सीने में दर्द, तेज़ सांस फूलना, बेहोशी, ज़्यादा खून बहना या दौरा पड़ना: तुरंत 112 पर कॉल करें या अस्पताल जाएं।

यह लेख सामान्य जानकारी है, यह जांच या दवा की पर्ची नहीं है।`;

export function questionPostContent(p: QuestionPost): string {
  const local = LOCAL_SECTION[p.category];
  const deep = DEEP[p.slug]?.sections;
  return `${p.body}\n${deep ? `\n${deep}\n` : ''}${local ? `\n${local}\n` : ''}${p.lang === 'hi' ? FOOTER_HI : FOOTER_EN}`;
}
