import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import { AnimatedTitle } from "./animated-title";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

export const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mt-36 mb-8 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">
          Welcome to Battlegrounds
        </p>

        <AnimatedTitle containerClass="mt-5 !text-black text-center">
          {
            "Disc<b>o</b>ver India&apos;s l<b>a</b>rgest <br /> battle r<b>o</b>yale"
          }
        </AnimatedTitle>

        <div className="about-subtext">
          <p>The Battle Begins—drop into Erangel, Miramar, and Livik with your squad</p>
          <p>BGMI unites millions of players in intense 100-player survival combat</p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="/img/BGMI Tournament.jpeg"
            alt="BGMI Tournament"
            className="absolute top-0 left-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};
