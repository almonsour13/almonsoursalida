"use client";

import { cn } from "@/lib/utils";
import {
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";

const SHOW_AFTER = 0.02; // fraction of page scrolled before the button appears

export default function ScrollToTopButton() {
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const [visible, setVisible] = useState(false);

    // Smooth the ring so it doesn't jitter with scroll events
    const smooth = useSpring(scrollYProgress, {
        stiffness: 200,
        damping: 30,
        restDelta: 0.001,
    });
    const progress = reduceMotion ? scrollYProgress : smooth;
    const background = useTransform(
        progress,
        (p) =>
            `conic-gradient(var(--primary) ${p * 360}deg, var(--border) 0deg)`,
    );

    // Only re-render when visibility flips, not on every scroll tick
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const next = latest > SHOW_AFTER;
        setVisible((prev) => (prev === next ? prev : next));
    });

    return (
        <motion.div
            aria-hidden={!visible}
            style={{ background }}
            className={cn(
                "fixed bottom-8 right-4 z-20 rounded-full p-px transition duration-300 ease-in-out md:right-8",
                visible
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-24 opacity-0",
            )}
        >
            <Button
                type="button"
                variant="outline"
                size="icon"
                tabIndex={visible ? 0 : -1}
                aria-label="Scroll to top"
                className="rounded-full border-0 bg-background"
                onClick={() =>
                    window.scrollTo({
                        top: 0,
                        behavior: reduceMotion ? "auto" : "smooth",
                    })
                }
            >
                <ArrowUp className="h-4 w-4 text-primary" aria-hidden="true" />
            </Button>
        </motion.div>
    );
}
