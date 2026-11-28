"use client";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useCallback, useRef, useState } from "react";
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

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [busy, setBusy] = useState(false);
    const [rotation, setRotation] = useState(0);

    const handleThemeToggle = useCallback(async () => {
        if (busy) return;

        const next = resolvedTheme === "dark" ? "light" : "dark";
        const doc = document as ViewTransitionDocument;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        setRotation((r) => r + 180);

        if (!doc.startViewTransition || reduceMotion || !buttonRef.current) {
            setTheme(next);
            return;
        }

        // Circle origin = button center; radius reaches the farthest corner
        const rect = buttonRef.current.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const radius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y),
        );

        setBusy(true);
        const transition = doc.startViewTransition(() => {
            flushSync(() => setTheme(next));
        });

        try {
            await transition.ready;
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
    }, [busy, resolvedTheme, setTheme]);

    return (
        <Button
            ref={buttonRef}
            onClick={handleThemeToggle}
            variant="outline"
            size="icon"
            aria-label="Toggle theme"
            className="fixed top-36 md:top-44 right-4 md:right-8 rounded-full z-20"
        >
            <motion.div
                animate={{ rotate: rotation }}
                transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            >
                <Sun className="w-4 h-4 dark:hidden" />
                <Moon className="w-4 h-4 hidden dark:block" />
            </motion.div>
        </Button>
    );
}
