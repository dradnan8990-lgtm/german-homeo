import Link from 'next/link';
import {
  Scissors, Flame, ScanFace, Activity, Flower2, Snowflake, Sparkles, Brain, HeartPulse, Wind, Bone, Soup,
  ArrowRight, MessageCircleQuestion, type LucideIcon,
} from 'lucide-react';
import BookButton from '@/components/booking/BookButton';
import { diseases } from '@/lib/diseases';

/**
 * Home page "What problem are you facing?" picker.
 * Cards use the words patients actually type into Google and WhatsApp, not textbook titles.
 * Each card links to its condition page (internal linking kept as before) and has a Book button
 * that opens the booking dialog with that problem already chosen.
 * No cure or result claims: the cards only name the problem.
 */
type Problem = { slug: string; ask: string; hi: string; concern: string; Icon: LucideIcon };

const PROBLEMS: Problem[] = [
  { slug: 'hair-fall-homeopathy-treatment-allahabad', ask: 'Hair falling a lot', hi: 'बाल बहुत झड़ रहे हैं', concern: 'Hair fall', Icon: Scissors },
  { slug: 'piles-treatment-homeopathy-allahabad', ask: 'Piles pain or bleeding', hi: 'बवासीर, दर्द या खून', concern: 'Piles', Icon: Flame },
  { slug: 'skin-disease-eczema-psoriasis-homeopathy-treatment', ask: 'Itchy skin, eczema, psoriasis', hi: 'खुजली, चर्म रोग', concern: 'Skin problem', Icon: ScanFace },
  { slug: 'kidney-stone-homeopathy-treatment', ask: 'Kidney stone pain', hi: 'पथरी का दर्द', concern: 'Kidney stone', Icon: Activity },
  { slug: 'pcos-thyroid-homeopathy-treatment', ask: 'PCOS, irregular periods, thyroid', hi: 'पीरियड्स अनियमित, थायरॉइड', concern: 'PCOS / thyroid', Icon: Flower2 },
  { slug: 'dandruff-homeopathy-treatment', ask: 'Dandruff and itchy scalp', hi: 'रूसी, सिर में खुजली', concern: 'Dandruff', Icon: Snowflake },
  { slug: 'acne-homeopathy-treatment', ask: 'Pimples on face', hi: 'चेहरे पर मुहांसे', concern: 'Pimples', Icon: Sparkles },
  { slug: 'migraine-headache-homeopathy-treatment', ask: 'Headache that keeps coming back', hi: 'बार-बार सिरदर्द, माइग्रेन', concern: 'Headache / migraine', Icon: Brain },
  { slug: 'diabetes-support-homeopathy-treatment', ask: 'Sugar (diabetes) support', hi: 'शुगर में सहायता', concern: 'Diabetes support', Icon: HeartPulse },
  { slug: 'asthma-allergy-homeopathy-treatment', ask: 'Breathing trouble, allergy, sneezing', hi: 'सांस फूलना, एलर्जी', concern: 'Asthma / allergy', Icon: Wind },
  { slug: 'joint-pain-arthritis-homeopathy-treatment', ask: 'Knee and joint pain', hi: 'घुटने और जोड़ों का दर्द', concern: 'Joint pain', Icon: Bone },
  { slug: 'digestive-issues-homeopathy-treatment', ask: 'Gas, acidity, loose motion', hi: 'गैस, एसिडिटी, पेट खराब', concern: 'Stomach problem', Icon: Soup },
];

export default function ProblemPicker() {
  const live = new Set(diseases.map((d) => d.slug));
  const items = PROBLEMS.filter((p) => live.has(p.slug));

  return (
    <section className="py-14 px-4 bg-gray-50" aria-labelledby="problem-picker-title">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-green-700 mb-2">आपको क्या परेशानी है?</p>
          <h2 id="problem-picker-title" className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">What problem are you facing?</h2>
          <p className="text-gray-600 max-w-xl mx-auto">Tap your problem to read about it, or press Book to see Dr Adnan Ahmad. Booking takes 20 seconds.</p>
        </div>

        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
          {items.map(({ slug, ask, hi, concern, Icon }) => (
            <li
              key={slug}
              className="group relative flex h-full items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-green-500 hover:shadow-md focus-within:border-green-500 sm:min-h-[150px] sm:flex-col sm:items-start sm:gap-0 sm:p-4"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green-50 text-green-700 transition-colors group-hover:bg-green-700 group-hover:text-white sm:mb-3">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                {/* The whole card links to the condition page (stretched link), as before */}
                <Link
                  href={`/${slug}`}
                  className="block text-[15px] font-semibold leading-snug text-gray-900 after:absolute after:inset-0 after:rounded-2xl after:content-[''] hover:text-green-800 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-green-600 focus-visible:after:ring-offset-2"
                >
                  {ask}
                </Link>
                <span lang="hi" className="mt-0.5 block text-xs text-gray-500">{hi}</span>
                <span className="mt-1 block text-xs font-medium text-green-700" aria-hidden="true">Learn more</span>
              </span>
              <BookButton
                concern={concern}
                from="home_problem_picker"
                className="relative z-10 flex shrink-0 items-center gap-1 rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 sm:mt-3 sm:w-full sm:justify-center sm:py-2.5"
              >
                <span className="sm:hidden">Book</span>
                <span className="hidden sm:inline">Book visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </BookButton>
            </li>
          ))}
          <li className="sm:col-span-2 md:col-span-3 lg:col-span-4">
            <BookButton
              from="home_problem_picker_other"
              className="group flex items-center gap-4 rounded-2xl bg-gray-900 p-4 text-left text-white shadow-sm transition-colors hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 sm:p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10">
                <MessageCircleQuestion className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">Problem not in the list?</span>
                <span className="block text-sm text-gray-300">Tell the clinic. The doctor sees many other health problems too.</span>
              </span>
              <span className="hidden shrink-0 items-center gap-1 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 sm:flex">
                Book visit <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 sm:hidden" aria-hidden="true" />
            </BookButton>
          </li>
        </ul>

        <div className="text-center mt-8">
          <Link href="/diseases" className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-900 transition-colors hover:border-gray-900">
            View All Health Topics <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
