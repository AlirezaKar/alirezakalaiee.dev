"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { ImageCarousel } from "@/components/experience/ImageCarousel";

function CloseIcon() {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.05 } }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-foreground"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
}

function ProjectContent({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed text-muted">{project.description}</p>

      {project.demoGif && (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border">
          {project.demoGif.endsWith(".mp4") || project.demoGif.endsWith(".webm") ? (
            <video
              src={project.demoGif}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={project.demoGif}
              alt={`${project.title} demo`}
              fill
              className="object-cover"
              sizes="(max-width: 500px) 100vw, 460px"
            />
          )}
        </div>
      )}

      <div>
        <h4 className="mb-2 text-sm text-foreground">Features</h4>
        <ul className="list-inside list-disc space-y-1 text-sm text-muted">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ExpandableExperienceCards() {
  const [active, setActive] = useState<Project | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (document.querySelector("[data-fullscreen-gallery]")) {
          return;
        }
        close();
      }
    }

    if (active) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, close]);

  useOutsideClick(ref, close, { ignoreSelector: "[data-fullscreen-gallery]" });

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-10 h-full w-full bg-black/20"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active ? (
          <div className="fixed inset-0 z-[100] grid place-items-center p-4">
            <motion.button
              key={`button-close-${active.title}-${id}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.05 } }}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card lg:hidden"
              onClick={close}
              aria-label="Close"
            >
              <CloseIcon />
            </motion.button>

            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="flex max-h-[90vh] w-full max-w-[500px] flex-col overflow-hidden rounded-3xl border border-border bg-card"
            >
              <motion.div
                layoutId={`image-${active.title}-${id}`}
                className="shrink-0"
              >
                <ImageCarousel
                  images={active.images}
                  alt={active.title}
                  variant="header"
                />
              </motion.div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <div className="p-4">
                  <motion.h3
                    layoutId={`title-${active.title}-${id}`}
                    className="font-normal text-foreground"
                  >
                    {active.title}
                  </motion.h3>
                  <motion.p
                    layoutId={`description-${active.title}-${id}`}
                    className="text-sm text-muted"
                  >
                    {active.description.slice(0, 80)}...
                  </motion.p>
                </div>

                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-4 pb-6"
                >
                  <ProjectContent project={active} />
                </motion.div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      <ul className="grid w-full gap-4 md:grid-cols-2">
        {projects.map((card) => (
          <motion.li
            layoutId={`card-${card.title}-${id}`}
            key={card.title}
            onClick={() => setActive(card)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive(card);
              }
            }}
            role="button"
            tabIndex={0}
            className="flex cursor-pointer flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:bg-card-hover"
          >
            <div className="flex flex-col gap-4">
              <motion.div layoutId={`image-${card.title}-${id}`}>
                <div className="relative h-40 w-full overflow-hidden rounded-lg">
                  <Image
                    src={card.thumbnail}
                    alt={card.title}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </motion.div>
              <div>
                <motion.h3
                  layoutId={`title-${card.title}-${id}`}
                  className="font-normal text-foreground"
                >
                  {card.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${card.title}-${id}`}
                  className="mt-1 line-clamp-2 text-sm text-muted"
                >
                  {card.description}
                </motion.p>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
