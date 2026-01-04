interface VideoEmbedProps {
    url: string;
    title?: string;
}

export default function VideoEmbed({ url, title }: VideoEmbedProps) {
    const getEmbedCode = (url: string) => {
        // YouTube
        if (url.includes('youtube.com') || url.includes('youtu.be')) {
            const videoId = url.includes('youtu.be')
                ? url.split('youtu.be/')[1]?.split('?')[0]
                : url.split('v=')[1]?.split('&')[0];
            return (
                <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube.com/embed/${videoId}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />
            );
        }

        // TikTok - use direct iframe embed for better compatibility
        if (url.includes('tiktok.com')) {
            const videoId = url.split('/video/')[1]?.split('?')[0];

            if (!videoId) {
                return (
                    <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-white/50">
                        Invalid TikTok URL
                    </div>
                );
            }

            return (
                <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.tiktok.com/player/v1/${videoId}?music_info=1&description=1`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                />
            );
        }

        // Instagram
        if (url.includes('instagram.com')) {
            return (
                <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`${url}embed/`}
                    allowFullScreen
                />
            );
        }

        // Fallback
        return (
            <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-white/50">
                Invalid video URL
            </div>
        );
    };

    return (
        <div className="group relative w-full overflow-hidden rounded-lg bg-black" style={{ aspectRatio: '9/16' }}>
            {getEmbedCode(url)}
            {title && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                    <p className="text-xs font-medium text-white">{title}</p>
                </div>
            )}
        </div>
    );
}