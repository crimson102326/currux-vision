import * as React from "react";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";

const VIDEOS = ["oN1UgbBmz1s", "cEP2HBTjX1I", "_eU-wOzuQRM"];

function VideoCard({
  videoId,
  isPlaying,
  onPlay,
  onStop,
}: {
  videoId: string;
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
}) {
  if (isPlaying) {
    return (
      <div className="w-full h-[400px] rounded-2xl overflow-hidden relative">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <button
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 hover:bg-black/90 flex items-center justify-center transition-colors z-10"
          aria-label="Close video"
          onClick={onStop}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4L12 12M12 4L4 12" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-[400px] rounded-2xl relative overflow-hidden cursor-pointer group" onClick={onPlay}>
      <img
        src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
        alt="Video thumbnail"
        className="w-full h-full object-cover"
      />
      <button
        className="absolute inset-0 m-auto w-16 h-12 flex items-center justify-center group-hover:scale-110 transition-transform"
        aria-label="Play video"
      >
        <svg
          width="64"
          height="48"
          viewBox="0 0 64 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="64" height="48" rx="12" fill="#FF0000" />
          <polygon points="26,14 26,34 44,24" fill="white" />
        </svg>
      </button>
    </div>
  );
}

export default function VideoCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [playingIndex, setPlayingIndex] = React.useState<number | null>(null);
  const plugin = React.useRef(
    AutoScroll({ speed: 1, stopOnInteraction: false, stopOnFocusIn: false })
  );

  const handlePlay = React.useCallback(
    (index: number) => {
      if (!api) return;
      setPlayingIndex(index);
      api.scrollTo(index);
      const autoScroll = api.plugins()?.autoScroll;
      if (autoScroll) {
        (autoScroll as unknown as { stop: () => void }).stop();
      }
    },
    [api]
  );

  const handleStop = React.useCallback(() => {
    setPlayingIndex(null);
    const autoScroll = api?.plugins()?.autoScroll;
    if (autoScroll) {
      (autoScroll as unknown as { play: () => void }).play();
    }
  }, [api]);

  return (
    <section className="mx-auto max-w-[1280px] py-8 px-2">
      <Carousel
        opts={{ loop: true, align: "center", dragFree: true }}
        plugins={[plugin.current]}
        setApi={setApi}
        className="w-full"
      >
        <CarouselContent>
          {VIDEOS.map((id, index) => (
            <CarouselItem key={id} className="basis-1/2">
              <VideoCard
                videoId={id}
                isPlaying={playingIndex === index}
                onPlay={() => handlePlay(index)}
                onStop={handleStop}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}
