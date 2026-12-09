import type { Metadata } from 'next';
import { Youtube, MessageCircle } from 'lucide-react';
import { diseases } from '@/lib/diseases';
import { siteConfig } from '@/lib/site-config';
import Link from 'next/link';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Video Gallery – Homeopathy Treatment Videos | Dr Adnan Ahmad',
  description:
    'Dr Adnan Ahmad ke homeopathy treatment videos – patient success stories, disease guides aur health education. Hair fall, piles, kidney stone, PCOS aur more.',
  alternates: { canonical: `${siteConfig.url}/videos` },
};

// Videos attached to disease pages, plus featured channels
const videoSections = [
  {
    title: 'Featured Videos',
    videos: [
      {
        id: 'dQw4w9WgXcQ',
        title: 'Homeopathy Kaise Kaam Karta Hai? – Dr Adnan Ahmad',
        description: 'Homeopathy ke basic principles aur treatment approach ka detailed explanation.',
      },
      {
        id: 'dQw4w9WgXcQ',
        title: 'Hair Fall Ka Complete Homeopathic Treatment',
        description: 'Hair fall ke causes, homeopathic medicines aur diet tips.',
      },
      {
        id: 'dQw4w9WgXcQ',
        title: 'Piles Surgery Se Bachne Ka Option',
        description: 'Kaise homeopathy se grade 1-3 piles bina surgery ke theek ho sakte hain.',
      },
    ],
  },
];

export default function VideosPage() {
  const diseasesWithVideos = diseases.filter((d) => d.youtubeVideoId);

  return (
    <>
      <section className="bg-gradient-to-br from-gray-900 to-green-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Video Gallery</h1>
          <p className="text-gray-300">
            Health education, treatment guides aur patient stories – Dr Adnan Ahmad ke YouTube channel se.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        {videoSections.map((section) => (
          <div key={section.title} className="mb-14">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{section.title}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.videos.map((video, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">{video.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{video.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {diseasesWithVideos.length > 0 && (
          <div className="mb-14">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Disease-Wise Treatment Videos</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {diseasesWithVideos.map((d) => (
                <div key={d.slug} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${d.youtubeVideoId}`}
                      title={`${d.name} Homeopathy Treatment`}
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">{d.name} Treatment</h3>
                    <Link href={`/${d.slug}`} className="text-green-700 text-xs font-medium hover:text-green-800">
                      Full treatment guide →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
          <Youtube className="h-10 w-10 text-red-600 mx-auto mb-3" />
          <h3 className="font-bold text-gray-900 mb-2">More Videos on YouTube</h3>
          <p className="text-gray-600 text-sm mb-4">
            Dr Adnan Ahmad ka YouTube channel – regular health tips aur treatment videos ke liye subscribe karein.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={siteConfig.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors"
            >
              Visit YouTube Channel
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Consultation
            </a>
          </div>
        </div>
      </section>

      <CTASection variant="banner" />
    </>
  );
}
