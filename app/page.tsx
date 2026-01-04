import VideoHero from '@/components/VideoHero';
import Navigation from '@/components/Navigation';
import VideoEmbed from '@/components/VideoEmbed';
import Link from 'next/link';

export default function Home() {
  const heroVideos = [
    '/videos/hero-banff.mp4',
    '/videos/hero-log.mp4',
    '/videos/hero-northernlights.mp4',
    '/videos/hero-desert.mp4',
    '/videos/hero-firelookout.mp4',
    '/videos/hero-mountains.mp4',
    '/videos/hero-whale.mp4',
    '/videos/hero-whale-drone.mp4',
    '/videos/hero-walk.mp4',
  ];

  const featuredVideos = [
    {
      url: 'https://www.tiktok.com/@corporate100/video/7388724622331628843',
      title: 'Exploring Olympic National Park!',
    },
    {
      url: 'https://www.tiktok.com/@corporate100/video/7394997143213215019',
      title: 'Backpacking in Banff!',
    },
    {
      url: 'https://www.tiktok.com/@corporate100/video/7432016593208511775',
      title: 'Visiting Gravity Falls!',
    },
  ];

  return (
    <>
      <Navigation />
      <main>
        <VideoHero videos={heroVideos} />

        <section className="bg-black py-24 text-white">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="mb-6 text-4xl font-bold md:text-6xl">
              Ace & Joji
            </h2>
            <p className="mb-8 text-lg text-white/70 md:text-xl">
              Follow along as we check off each adventure and create unforgettable memories.
            </p>
          </div>
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredVideos.map((video, index) => (
                <div key={index} className="mx-auto w-full max-w-sm">
                  <VideoEmbed url={video.url} title={video.title} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 py-12 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-2xl font-bold">SOCIALS</div>
            <div className="flex gap-6">
              <a href="https://tiktok.com/@corporate100" target="_blank" rel="noopener noreferrer" className="text-white/60 transition-colors hover:text-white">
                TikTok
              </a>
              <a href="https://instagram.com/corporate.100" target="_blank" rel="noopener noreferrer" className="text-white/60 transition-colors hover:text-white">
                Instagram
              </a>
              <a href="https://youtube.com/@corporate100" target="_blank" rel="noopener noreferrer" className="text-white/60 transition-colors hover:text-white">
                YouTube
              </a>

            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-8 text-center text-sm text-white/60">
            © 2025 Ace Fortuna LLC. All rights reserved. A World Without Borders.
          </div>
        </div>
      </footer>
    </>
  );
}
