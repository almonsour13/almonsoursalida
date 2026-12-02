"use client";

import { useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { useEffect } from "react";

let instance: Lenis | null = null;

// Use this instead of window.scrollTo while smooth scroll is active
export const getLenis = () => instance;

export default function SmoothScroll() {
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (reduceMotion) return;

        const lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            anchors: true, // smooth #hash links (nav, CTAs)
        });
        instance = lenis;

        let frame = requestAnimationFrame(function raf(time) {
            lenis.raf(time);
            frame = requestAnimationFrame(raf);
        });

        return () => {
            cancelAnimationFrame(frame);
            lenis.destroy();
            instance = null;
        };
    }, [reduceMotion]);

    return null;
}
