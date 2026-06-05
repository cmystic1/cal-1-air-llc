import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { Observer } from "gsap/Observer";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";

/* Register all GSAP plugins (standard + premium) once at module load.
   GSAP 3.13+ ships every plugin for free via npm. Guarding with `registered`
   prevents duplicate work if the module is re-imported during HMR. */
let registered = false;

export function registerGSAP() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(
    ScrollTrigger,
    ScrollToPlugin,
    SplitText,
    DrawSVGPlugin,
    MorphSVGPlugin,
    MotionPathPlugin,
    CustomEase,
    Flip,
    Observer,
    Draggable,
    InertiaPlugin
  );

  /* Site-wide tween defaults — every animation inherits these unless overridden */
  gsap.defaults({ ease: "power2.out", duration: 0.8 });

  /* Named custom ease — used across hero reveals for a distinctive feel */
  CustomEase.create("siteEase", "0.19, 1, 0.22, 1");
  CustomEase.create("siteHero", "0.77, 0, 0.175, 1");

  registered = true;
}

registerGSAP();

export { gsap, ScrollTrigger, SplitText };
