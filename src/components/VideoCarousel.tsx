import * as React from 'react';
import AutoScroll from 'embla-carousel-auto-scroll';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

type VideoCarouselProps = {
  videoIds: string[];
}

function VideoCard({
  videoId,
  onClick,
}: {
  videoId: string;
  onClick: () => void;
}) {
  return (
    <div
      className="w-full h-[250px] md:h-[400px] rounded-2xl relative overflow-hidden cursor-pointer group"
      onClick={onClick}
    >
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

export default function VideoCarousel({videoIds}: VideoCarouselProps) {
  const [selectedVideo, setSelectedVideo] = React.useState<string | null>(null);
  const plugin = React.useRef(
    AutoScroll({ speed: 1, stopOnInteraction: false, stopOnFocusIn: false })
  );

  return (
    <section className="mx-auto max-w-[1280px] py-8 px-2">
      <Carousel
        opts={{ loop: true, align: "center", dragFree: true }}
        plugins={[plugin.current]}
        className="w-full"
      >
        <CarouselContent>
          {videoIds.map((id) => (
            <CarouselItem key={id} className="basis-full md:basis-1/2">
              <VideoCard
                videoId={id}
                onClick={() => setSelectedVideo(id)}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      <Dialog
        open={selectedVideo !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedVideo(null);
        }}
      >
        <DialogContent
          className="max-w-[95vw] md:max-w-6xl p-0 overflow-hidden bg-black border-none"
          showCloseButton={true}
        >
          <DialogTitle className="sr-only">Video player</DialogTitle>
          {selectedVideo && (
            <iframe
              className="w-full aspect-video"
              src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
