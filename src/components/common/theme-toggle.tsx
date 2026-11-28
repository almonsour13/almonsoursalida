"use client";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { MouseEvent, useCallback, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "../ui/button";

type ViewTransitionDocument = Document & {
    startViewTransition?: (callback: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
    };
};

const DURATION = 700; // ms
const EASING = "cubic-bezier(0.65, 0, 0.35, 1)";
const GROUP = "theme-toggle";

type Point = { x: number; y: number };
type Size = { w: number; h: number };

// Button center in the transition's own coordinate space
function readOrigin(fallback: Point): Point {
    try {
        const cs = getComputedStyle(
            document.documentElement,
            `::view-transition-group(${GROUP})`,
        );
        const w = parseFloat(cs.width);
        const h = parseFloat(cs.height);
        if (!Number.isFinite(w) || !Number.isFinite(h)) return fallback;
        const m =
            cs.transform && cs.transform !== "none"
                ? new DOMMatrixReadOnly(cs.transform)
                : new DOMMatrixReadOnly();
        return { x: m.m41 + w / 2, y: m.m42 + h / 2 };
    } catch {
        return fallback;
    }
}

// Size of the snapshot the circle is clipped against
function readSize(fallback: Size): Size {
    try {
        const cs = getComputedStyle(
            document.documentElement,
            "::view-transition-group(root)",
        );
        const w = parseFloat(cs.width);
        const h = parseFloat(cs.height);
        if (!Number.isFinite(w) || !Number.isFinite(h)) return fallback;
        return { w, h };
    } catch {
        return fallback;
    }
}

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const [busy, setBusy] = useState(false);
    const [rotation, setRotation] = useState(0);

    const handleThemeToggle = useCallback(
        async (e: MouseEvent<HTMLButtonElement>) => {
            if (busy) return;

            const next = resolvedTheme === "dark" ? "light" : "dark";
            const doc = document as ViewTransitionDocument;
            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;

            setRotation((r) => r + 180);

            if (!doc.startViewTransition || reduceMotion) {
                setTheme(next);
                return;
            }

            // Fallback origin, measured synchronously before anything changes
            const rect = e.currentTarget.getBoundingClientRect();
            const fallback = {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
            };

            setBusy(true);
            const transition = doc.startViewTransition(() => {
                flushSync(() => setTheme(next));
            });

            try {
                await transition.ready;

                const { x, y } = readOrigin(fallback);
                const { w, h } = readSize({
                    w: window.innerWidth,
                    h: window.innerHeight,
                });
                const radius = Math.hypot(
                    Math.max(x, w - x),
                    Math.max(y, h - y),
                );

                document.documentElement.animate(
                    {
                        clipPath: [
                            `circle(0px at ${x}px ${y}px)`,
                            `circle(${radius}px at ${x}px ${y}px)`,
                        ],
                    },
                    {
                        duration: DURATION,
                        easing: EASING,
                        pseudoElement: "::view-transition-new(root)",
                    },
                );
                await transition.finished;
            } finally {
                setBusy(false);
            }
        },
        [busy, resolvedTheme, setTheme],
    );

    return (
        <Button
            onClick={handleThemeToggle}
            variant="outline"
            size="icon"
            aria-label="Toggle theme"
            style={{ viewTransitionName: GROUP }}
            className="fixed right-4 top-36 z-20 rounded-full md:right-8 md:top-44"
        >
            <motion.div
                animate={{ rotate: rotation }}
                transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            >
                <Sun className="h-4 w-4 dark:hidden" />
                <Moon className="hidden h-4 w-4 dark:block" />
            </motion.div>
        </Button>
    );
}
