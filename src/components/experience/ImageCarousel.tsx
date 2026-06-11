"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

function subscribe() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

interface ImageCarouselProps {
  images: string[];
  alt: string;
  variant?: "default" | "header";
}

export function ImageCarousel({
  images,
  alt,
  variant = "default",
}: ImageCarouselProps) {
  const isHeader = variant === "header";
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const scrollToIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, images.length - 1));
      setActiveIndex(clamped);

      const container = scrollRef.current;
      if (!container) return;

      const slide = container.children[clamped] as HTMLElement | undefined;
      slide?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    },
    [images.length]
  );

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const slides = Array.from(container.children) as HTMLElement[];
    const center = container.scrollLeft + container.clientWidth / 2;
    let closest = 0;
    let minDistance = Infinity;

    slides.forEach((slide, index) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(center - slideCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closest = index;
      }
    });

    setActiveIndex(closest);
  }, []);

  const openFullscreen = useCallback(() => setIsFullscreen(true), []);
  const closeFullscreen = useCallback(() => setIsFullscreen(false), []);

  useEffect(() => {
    if (!isFullscreen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopImmediatePropagation();
        closeFullscreen();
      } else if (event.key === "ArrowLeft") {
        event.stopPropagation();
        scrollToIndex(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.stopPropagation();
        scrollToIndex(activeIndex + 1);
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [isFullscreen, activeIndex, scrollToIndex, closeFullscreen]);

  if (images.length === 0) return null;

  const fullscreenOverlay = isFullscreen && mounted ? (
    createPortal(
      <div
        data-fullscreen-gallery
        className="fixed inset-0 z-[200] flex flex-col bg-black/95"
        role="dialog"
        aria-modal="true"
        aria-label={`${alt} fullscreen gallery`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeFullscreen}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-black/70"
          aria-label="Close fullscreen"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative flex flex-1 items-center justify-center p-4 pt-14">
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToIndex(activeIndex - 1);
                }}
                disabled={activeIndex === 0}
                className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-opacity disabled:opacity-30"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToIndex(activeIndex + 1);
                }}
                disabled={activeIndex === images.length - 1}
                className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-opacity disabled:opacity-30"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="relative h-full w-full max-h-[calc(100vh-6rem)] max-w-6xl">
            <Image
              src={images[activeIndex]}
              alt={`${alt} screenshot ${activeIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
        </div>

        {images.length > 1 && (
          <div className="flex justify-center gap-2 pb-6">
            {images.map((src, index) => (
              <button
                key={`fs-dot-${src}-${index}`}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToIndex(index);
                }}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-6 bg-white"
                    : "w-2 bg-white/40"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>,
      document.body
    )
  ) : null;

  return (
    <>
      <div className={isHeader ? "space-y-2" : "space-y-3"}>
        <div className="relative">
          <button
            type="button"
            onClick={openFullscreen}
            className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-card"
            aria-label="View image fullscreen"
          >
            <Maximize className="h-3.5 w-3.5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-opacity disabled:opacity-30"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex === images.length - 1}
                className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-opacity disabled:opacity-30 sm:right-3"
                aria-label="Next image"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className={`flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
              isHeader ? "" : "gap-3"
            }`}
          >
            {images.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="w-full shrink-0 snap-center"
              >
                <div
                  className={`relative aspect-video w-full overflow-hidden ${
                    isHeader
                      ? "sm:rounded-t-3xl"
                      : "rounded-lg border border-border"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${alt} screenshot ${index + 1}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 500px) 100vw, 460px"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {images.length > 1 && (
          <div
            className={`flex justify-center gap-1.5 ${isHeader ? "pb-1" : ""}`}
          >
            {images.map((src, index) => (
              <button
                key={`dot-${src}-${index}`}
                type="button"
                onClick={() => scrollToIndex(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-4 bg-foreground"
                    : "w-1.5 bg-border"
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {fullscreenOverlay}
    </>
  );
}
