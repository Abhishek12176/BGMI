import { VIDEO_LINKS } from "@/constants";
import { PropsWithChildren, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

interface BentoTiltProps {
  className?: string;
}

const BentoTilt = ({
  children,
  className = "",
}: PropsWithChildren<BentoTiltProps>) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98, 0.98, 0.98)`;

    setTransformStyle(newTransform);
  };
  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

interface BentoCardProps {
  src: string;
  title: React.ReactNode;
  description?: string;
}

const BentoCard = ({ src, title, description }: BentoCardProps) => {
  return (
    <article className="relative size-full">
      <video
        src={src}
        loop
        muted
        autoPlay
        playsInline
        preload="metadata"
        className="absolute top-0 left-0 size-full object-cover object-center"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/40" />

      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="mt-3 max-w-64 text-sm md:text-base">{description}</p>
          )}
        </div>
      </div>
    </article>
  );
};

export const Features = () => {
  return (
    <section className="bg-black pb-52">
      <div className="container mx-auto px-3 md:px-10">
        <div className="px-5 py-32">
          <p className="font-circular-web text-lg text-blue-50">
            Into the Battlegrounds
          </p>

          <p className="font-circular-web max-w-md text-lg text-blue-50 opacity-50">
            Explore iconic maps, mythic X-Suits, intense Arena modes, and
            legendary crossover events built for mobile champions.
          </p>
        </div>

        <BentoTilt className="border-hsla relative mb-7 aspect-video w-full overflow-hidden rounded-md md:h-[70vh]">
          <BentoCard
            src={VIDEO_LINKS.feature1}
            title={
              <>
                Er<b>a</b>ngel
              </>
            }
            description="The iconic 8x8 km battleground where squads drop, loot, and fight for the Winner Winner Chicken Dinner."
          />
        </BentoTilt>

        <div
          id="nexus"
          className="grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          <BentoTilt className="border-hsla relative aspect-video w-full overflow-hidden rounded-md transition-transform duration-300 ease-out">
            <BentoCard
              src={VIDEO_LINKS.feature2}
              title={
                <>
                  X-S<b>u</b>its
                </>
              }
              description="Unlock mythic upgradable outfits, dazzling entry emotes, and rare weapon finishes."
            />
          </BentoTilt>

          <BentoTilt className="border-hsla relative aspect-video w-full overflow-hidden rounded-md transition-transform duration-300 ease-out">
            <BentoCard
              src={VIDEO_LINKS.feature3}
              title={
                <>
                  Cl<b>a</b>n Wars
                </>
              }
              description="Team up with your squad in ranked matches, custom rooms, and high-stakes tournaments."
            />
          </BentoTilt>

          <BentoTilt className="border-hsla relative aspect-video w-full overflow-hidden rounded-md transition-transform duration-300 ease-out">
            <BentoCard
              src={VIDEO_LINKS.feature4}
              title={
                <>
                  M<b>y</b>thic Forge
                </>
              }
              description="Wield legendary gun skins and mystical hero sets forged for the final zone."
            />
          </BentoTilt>

          <BentoTilt className="border-hsla relative aspect-video w-full overflow-hidden rounded-md transition-transform duration-300 ease-out">
            <video
              src={VIDEO_LINKS.feature5}
              loop
              muted
              autoPlay
              playsInline
              preload="metadata"
              className="size-full object-cover object-center"
            />
          </BentoTilt>

          <BentoTilt className="relative overflow-hidden rounded-md transition-transform duration-300 ease-out md:col-span-2">
            <div className="flex size-full min-h-44 flex-col justify-between bg-violet-300 p-6 md:flex-row md:items-center">
              <h1 className="bento-title special-font max-w-md text-black">
                M<b>o</b>re ev<b>e</b>nts so<b>o</b>n!
              </h1>

              <TiLocationArrow className="m-5 scale-[4] self-end md:self-center" />
            </div>
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};
