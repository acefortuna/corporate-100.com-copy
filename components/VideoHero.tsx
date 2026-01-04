'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

interface VideoHeroProps {
    videos: string[];
}

export default function VideoHero({ videos }: VideoHeroProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMobile, setIsMobile] = useState<boolean | null>(null);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    useEffect(() => {
        // Detect mobile device
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        // Play current video when index changes or mobile state changes
        const currentVideo = videoRefs.current[currentIndex];
        if (currentVideo) {
            currentVideo.currentTime = 0;
            currentVideo.play().catch(console.error);
        }
    }, [currentIndex, isMobile]);

    const handleVideoEnd = () => {
        // Move to next video when current one ends
        setCurrentIndex((prevIndex) => (prevIndex + 1) % videos.length);
    };

    // Get mobile or desktop version of video
    const getVideoSrc = (video: string) => {
        if (isMobile) {
            // Get filename and add mobile path
            const filename = video.split('/').pop();
            return `/videos/mobile/${filename?.replace('.mp4', '-mobile.mp4')}`;
        }
        return video;
    };

    // Don't render videos until we know if it's mobile or not
    if (isMobile === null) {
        return (
            <div className="relative h-screen w-full overflow-hidden bg-black">
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
                <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
                    <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl">
                        CORPORATE 100
                    </h1>
                    <p className="mb-8 max-w-2xl text-xl text-white/90 md:text-2xl">
                        100 Things To Do Before I Die A Corporate Slave
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative h-screen w-full overflow-hidden bg-black">
            {videos.map((video, index) => (
                <video
                    key={`${index}-${isMobile ? 'mobile' : 'desktop'}`}
                    ref={(el) => {
                        videoRefs.current[index] = el;
                    }}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${index === currentIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                    muted
                    playsInline
                    preload={index === currentIndex ? 'auto' : 'none'}
                    onEnded={handleVideoEnd}
                    src={getVideoSrc(video)}
                />
            ))}

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />

            {/* Content overlay */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
                <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl lg:text-8xl">
                    CORPORATE 100
                </h1>
                <p className="mb-8 max-w-2xl text-xl text-white/90 md:text-2xl">
                    100 Things To Do Before I Die A Corporate Slave
                </p>
                <Link
                    href="/bucket-list"
                    className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-black transition-all hover:scale-105 hover:bg-white/90"
                >
                    Explore the List
                </Link>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
                <div className="flex flex-col items-center">
                    <span className="mb-2 text-sm text-white/80">Scroll</span>
                    <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                    </svg>
                </div>
            </div>
        </div>
    );
}
