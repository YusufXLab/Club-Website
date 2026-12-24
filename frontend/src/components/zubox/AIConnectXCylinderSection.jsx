import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import KinetixCylinder16 from "./KinetixCylinder16";

export default function AIConnectXCylinderSection() {
    const prefersReducedMotion = useReducedMotion();
    const stageRef = useRef(null);

    // Fade-in driven by live geometry unless reduced motion is active (always opacity 1)
    useEffect(() => {
        const el = stageRef.current;
        if (!el)
            return;
        if (prefersReducedMotion) {
            el.style.opacity = "1";
            el.style.pointerEvents = "";
            return;
        }
        let last = -1;
        const update = () => {
            const vh = window.innerHeight;
            const stageTop = el.getBoundingClientRect().top;
            const inP = Math.min(1, Math.max(0, (vh - stageTop) / (vh * 0.65)));
            const op = Math.round(inP * 1000) / 1000;
            if (op !== last) {
                last = op;
                el.style.opacity = String(op);
                el.style.pointerEvents = op < 0.05 ? "none" : "";
            }
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [prefersReducedMotion]);

    return (
        <section id="team" className="relative z-30 w-full min-h-screen min-h-[100dvh] flex items-center justify-center bg-transparent select-none py-16 sm:py-24">
            <span id="cylinder" className="sr-only"/>
            <div ref={stageRef} style={{ opacity: prefersReducedMotion ? 1 : 0 }} className="relative flex w-full flex-col items-center justify-center will-change-[opacity]">
                <KinetixCylinder16 fullscreen={true}/>
            </div>
        </section>
    );
}
