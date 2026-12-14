import { useRef, useState } from "react";
import { FaPlay, FaVolumeMute, FaVolumeUp } from "react-icons/fa";

import { VIDEO_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

import { AnimatedTitle } from "./animated-title";

interface TrailerItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  src: string;
}

const TRAILERS: TrailerItem[] = [
  {
    id: "trailer-1",
    label: "Trailer 01",
    title: "Battlegrounds Drop",
    subtitle: "High-octane entry, hot-drop action & intense squad combat",
    src: VIDEO_LINKS.trailer1,
  },
  {
    id: "trailer-2",
    label: "Trailer 02",
    title: "Final Zone Highlights",
    subtitle: "Best clutch moments, mythic finishes & Chicken Dinner",
    src: VIDEO_LINKS.trailer2,
  },
];

const MOMENTS = [
  { label: "Hot Drop", ratio: 0.05 },
  { label: "Squad Wipe", ratio: 0.3 },
  { label: "Final Zone", ratio: 0.6 },
  { label: "Chicken Dinner", ratio: 0.85 },
] as const;

export const Trailer = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [activeMoment, setActiveMoment] = useState<string>("Hot Drop");
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeTrailer = TRAILERS[activeIndex];

  const handleSelectTrailer = (index: number) => {
    setActiveIndex(index);
    setActiveMoment("Hot Drop");
  };

  const handleJumpToMoment = (label: string, ratio: number) => {
    setActiveMoment(label);
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }

    video.currentTime = video.duration * ratio;
    void video.play();
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <section
      id="trailer"
      className="relative w-screen bg-black px-5 py-24 text-blue-50 md:px-10"
    >
      <div className="container mx-auto">
        <div className="mb-12 flex flex-col items-center text-center">
          <p className="font-general text-xs uppercase tracking-widest text-violet-300">
            Official BGMI Showcase
          </p>

          <AnimatedTitle containerClass="mt-4 text-center">
            {"O<b>f</b>ficial Tr<b>a</b>ilers"}
          </AnimatedTitle>

          <p className="font-circular-web mt-4 max-w-xl text-sm text-blue-50/70 md:text-base">
            Watch the best moments captured straight from the battlegrounds.
            Switch trailers or jump directly to key combat highlights.
          </p>
        </div>

        {/* Main 16:9 Trailer Player */}
        <div className="border-hsla relative mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-xl bg-zinc-950 shadow-2xl">
          <video
            key={activeTrailer.src}
            ref={videoRef}
            src={activeTrailer.src}
            autoPlay
            loop
            muted={isMuted}
            controls
            playsInline
            preload="metadata"
            className="size-full object-cover object-center"
          />

          <div className="pointer-events-none absolute top-4 right-4 flex items-center justify-end">
            <button
              type="button"
              onClick={toggleMute}
              className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 font-general text-[10px] uppercase text-white backdrop-blur-sm transition hover:bg-black"
              title={isMuted ? "Unmute Trailer" : "Mute Trailer"}
            >
              {isMuted ? (
                <>
                  <FaVolumeMute className="size-3.5 text-yellow-300" />
                  <span>Unmute</span>
                </>
              ) : (
                <>
                  <FaVolumeUp className="size-3.5 text-yellow-300" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Best Moments Quick Jump Bar */}
        <div className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-zinc-900/70 px-5 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-general mr-2 text-[10px] uppercase tracking-wider text-blue-50/60">
              Best Moments:
            </span>
            {MOMENTS.map((moment) => (
              <button
                key={moment.label}
                type="button"
                onClick={() => handleJumpToMoment(moment.label, moment.ratio)}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-1.5 font-general text-[11px] uppercase transition",
                  activeMoment === moment.label
                    ? "bg-yellow-300 font-semibold text-black"
                    : "bg-white/10 text-blue-50 hover:bg-white/20"
                )}
              >
                {moment.label}
              </button>
            ))}
          </div>

          <p className="font-circular-web text-xs text-blue-50/60">
            {activeTrailer.subtitle}
          </p>
        </div>

        {/* Trailer Switcher Cards */}
        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
          {TRAILERS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTrailer(idx)}
                className={cn(
                  "group flex cursor-pointer items-center gap-4 rounded-xl border p-3 text-left transition",
                  isActive
                    ? "border-yellow-300 bg-zinc-900"
                    : "border-white/10 bg-zinc-950 hover:border-white/30"
                )}
              >
                <div className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-lg bg-black">
                  <video
                    src={item.src}
                    muted
                    playsInline
                    preload="metadata"
                    className="size-full object-cover object-center transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/35">
                    <FaPlay className="size-4 text-yellow-300" />
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="font-general text-[10px] uppercase tracking-wider text-yellow-300">
                    {item.label}
                  </p>
                  <h3 className="font-zentry mt-0.5 text-xl uppercase text-white">
                    {item.title}
                  </h3>
                  <p className="font-circular-web mt-1 line-clamp-2 text-xs text-blue-50/60">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
