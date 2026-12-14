import { useState } from "react";
import { IoClose } from "react-icons/io5";

import { Button } from "./button";

interface ImageClipBoxProps {
  src: string;
  alt: string;
  clipClass?: string;
}

const ImageClipBox = ({ src, alt, clipClass }: ImageClipBoxProps) => (
  <div className={clipClass}>
    <img src={src} alt={alt} />
  </div>
);

export const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ign, setIgn] = useState("");
  const [playerId, setPlayerId] = useState("");
  const [role, setRole] = useState("Assaulter");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ign.trim() || !playerId.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSubmitted(false);
    setIgn("");
    setPlayerId("");
  };

  return (
    <section id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-lg bg-black py-24 text-blue-50 sm:overflow-hidden">
        <div className="absolute top-0 -left-20 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src="/img/Event 3.jpg.jpeg"
            alt="BGMI Godzilla Event"
            clipClass="contact-clip-path-1"
          />

          <ImageClipBox
            src="/img/event 2.jpg.jpeg"
            alt="BGMI Frost Event"
            clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
          />
        </div>

        <div className="absolute -top-40 left-20 w-60 sm:top-1/2 md:right-10 md:left-auto lg:top-20 lg:w-80">
          <ImageClipBox
            src="/img/IMG_4e89b04c-a0f1-4e82-88c3-b76046a9d6ac.jpg.jpeg"
            alt="BGMI Mythic X-Suit"
            clipClass="sword-man-clip-path md:scale-125"
          />
        </div>

        <div className="flex flex-col items-center text-center">
          <p className="font-general text-[10px] uppercase">Join the Squad</p>

          <p className="special-font font-zentry mt-10 w-full text-5xl leading-[0.9] md:text-[6rem]">
            Let&apos;s b<b>u</b>ild the
            <br /> next champi<b>o</b>n <br /> sq<b>u</b>ad t<b>o</b>gether
          </p>

          <Button
            containerClass="mt-10 cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            Join Now
          </Button>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-zinc-950 p-6 text-blue-50 shadow-2xl">
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-4 right-4 cursor-pointer rounded-full p-1.5 text-blue-50/70 transition hover:bg-white/10 hover:text-white"
              aria-label="Close modal"
            >
              <IoClose className="size-5" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <p className="font-general text-xs uppercase tracking-widest text-yellow-300">
                  Registration Confirmed
                </p>
                <h3 className="font-zentry mt-2 text-3xl uppercase text-white">
                  Welcome, {ign}!
                </h3>
                <p className="font-circular-web mt-3 text-sm text-blue-50/70">
                  BGMI ID <span className="text-white">{playerId}</span>{" "}
                  registered as{" "}
                  <span className="text-yellow-300">{role}</span>. See you in
                  Erangel!
                </p>
                <Button
                  containerClass="mt-6 mx-auto bg-yellow-300"
                  onClick={handleClose}
                >
                  Done
                </Button>
              </div>
            ) : (
              <>
                <p className="font-general text-[10px] uppercase tracking-widest text-yellow-300">
                  BGMI Squad Registration
                </p>
                <h3 className="font-zentry mt-1 text-3xl uppercase text-white">
                  Join the Squad
                </h3>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="font-general mb-1 block text-[10px] uppercase text-blue-50/70">
                      In-Game Name (IGN)
                    </label>
                    <input
                      type="text"
                      required
                      value={ign}
                      onChange={(e) => setIgn(e.target.value)}
                      placeholder="e.g. SoulMortal"
                      className="w-full rounded-lg border border-white/15 bg-zinc-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-yellow-300"
                    />
                  </div>

                  <div>
                    <label className="font-general mb-1 block text-[10px] uppercase text-blue-50/70">
                      BGMI Character ID
                    </label>
                    <input
                      type="text"
                      required
                      value={playerId}
                      onChange={(e) => setPlayerId(e.target.value)}
                      placeholder="e.g. 5123456789"
                      className="w-full rounded-lg border border-white/15 bg-zinc-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-yellow-300"
                    />
                  </div>

                  <div>
                    <label className="font-general mb-1 block text-[10px] uppercase text-blue-50/70">
                      Squad Role
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full rounded-lg border border-white/15 bg-zinc-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-yellow-300"
                    >
                      <option value="Assaulter">Assaulter</option>
                      <option value="IGL">IGL (In-Game Leader)</option>
                      <option value="Sniper">Sniper</option>
                      <option value="Support">Support</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="font-general w-full cursor-pointer rounded-full bg-yellow-300 py-3 text-xs font-semibold uppercase text-black transition hover:opacity-85"
                  >
                    Submit Squad Entry
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
