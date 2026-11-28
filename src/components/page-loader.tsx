"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const LOADING_MESSAGES = [
    "Setting things up",
    "Loading the details",
    "Almost there",
];

const STEP_MS = 1500;
const MIN_VISIBLE_MS = 1800; // minimum time before the loader can finish
const HOLD_MS = 600; // pause on the full state before sliding away
const EASE = [0.22, 1, 0.36, 1] as const;
const LAST_STEP = LOADING_MESSAGES.length - 1;
const pad = (n: number) => String(n).padStart(2, "0");

export default function PageLoader() {
    const reduceMotion = !!useReducedMotion();
    const [step, setStep] = useState(0);
    const [done, setDone] = useState(false);
    const [visible, setVisible] = useState(true);

    // Cycle through the messages (stops on the last one)
    useEffect(() => {
        if (reduceMotion || done) return;
        const id = setInterval(
            () => setStep((s) => Math.min(s + 1, LAST_STEP)),
            STEP_MS,
        );
        return () => clearInterval(id);
    }, [reduceMotion, done]);

    // Page ready + minimum time -> complete -> hold -> slide away
    useEffect(() => {
        let cancelled = false;
        const timers: ReturnType<typeof setTimeout>[] = [];
        let onLoad: (() => void) | null = null;

        const minDelay = new Promise<void>((resolve) => {
            timers.push(setTimeout(resolve, MIN_VISIBLE_MS));
        });
        const pageReady = new Promise<void>((resolve) => {
            if (document.readyState === "complete") return resolve();
            onLoad = () => resolve();
            window.addEventListener("load", onLoad, { once: true });
        });

        Promise.all([minDelay, pageReady]).then(() => {
            if (cancelled) return;
            setStep(LAST_STEP);
            setDone(true);
            timers.push(
                setTimeout(() => setVisible(false), reduceMotion ? 0 : HOLD_MS),
            );
        });

        return () => {
            cancelled = true;
            timers.forEach(clearTimeout);
            if (onLoad) window.removeEventListener("load", onLoad);
        };
    }, [reduceMotion]);

    // Lock scroll while visible, restore whatever was there before
    useEffect(() => {
        if (!visible) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prev;
        };
    }, [visible]);

    const exitMain = reduceMotion
        ? { opacity: 0, transition: { duration: 0.2 } }
        : { y: "-100%", transition: { duration: 0.85, ease: EASE } };

    const exitCurtain = reduceMotion
        ? { opacity: 0, transition: { duration: 0.2 } }
        : {
              y: "-100%",
              transition: { duration: 0.85, ease: EASE, delay: 0.12 },
          };

    return (
        <AnimatePresence>
            {visible && (
                <>
                    <motion.div
                        key="loader-curtain"
                        aria-hidden="true"
                        initial={{ y: 0 }}
                        exit={exitCurtain}
                        className="fixed inset-0 z-[99] h-dvh w-full bg-primary"
                    />
                    <motion.div
                        key="page-loader"
                        role="status"
                        aria-live="polite"
                        aria-busy={!done}
                        initial={{ y: 0 }}
                        exit={exitMain}
                        className="fixed inset-0 z-[100] flex h-dvh w-full items-center justify-center overflow-hidden bg-background px-4 shadow-2xl"
                    >
                        <span className="sr-only">
                            {done ? "Ready" : "Loading"}
                        </span>

                        <motion.div
                            aria-hidden="true"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.6,
                                ease: EASE,
                            }}
                            className="relative flex w-full max-w-xs flex-col gap-4"
                        >
                            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                                <span className="relative flex size-2">
                                    {!reduceMotion && !done && (
                                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                                    )}
                                    <span className="relative inline-flex size-2 rounded-full bg-primary" />
                                </span>
                                {done ? "Ready" : "Loading"}
                            </div>

                            <div className="flex items-baseline">
                                <span className="relative inline-flex h-[1.1em] overflow-hidden font-mono text-4xl leading-none tabular-nums text-foreground">
                                    <AnimatePresence
                                        mode="popLayout"
                                        initial={false}
                                    >
                                        <motion.span
                                            key={step}
                                            initial={{ y: "100%", opacity: 0 }}
                                            animate={{ y: "0%", opacity: 1 }}
                                            exit={{ y: "-100%", opacity: 0 }}
                                            transition={{
                                                duration: reduceMotion
                                                    ? 0
                                                    : 0.45,
                                                ease: EASE,
                                            }}
                                            className="inline-block"
                                        >
                                            {pad(step + 1)}
                                        </motion.span>
                                    </AnimatePresence>
                                </span>
                                <span className="ml-2 font-mono text-base text-muted-foreground">
                                    / {pad(LOADING_MESSAGES.length)}
                                </span>
                            </div>

                            <div className="flex gap-2">
                                {LOADING_MESSAGES.map((message, i) => {
                                    const filled = i <= step;
                                    const active = i === step && !done;
                                    return (
                                        <div
                                            key={message}
                                            className={cn(
                                                "relative h-1 flex-1 overflow-hidden rounded-full transition-colors duration-500",
                                                filled
                                                    ? "bg-primary"
                                                    : "bg-border",
                                            )}
                                        >
                                            {active && !reduceMotion && (
                                                <motion.span
                                                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-primary-foreground/50 to-transparent"
                                                    initial={{ x: "-100%" }}
                                                    animate={{ x: "300%" }}
                                                    transition={{
                                                        duration: 1.2,
                                                        repeat: Infinity,
                                                        ease: "easeInOut",
                                                    }}
                                                />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="h-6 overflow-hidden">
                                <AnimatePresence mode="wait">
                                    <motion.p
                                        key={step}
                                        initial={{
                                            opacity: 0,
                                            y: 10,
                                            filter: "blur(4px)",
                                        }}
                                        animate={{
                                            opacity: 1,
                                            y: 0,
                                            filter: "blur(0px)",
                                        }}
                                        exit={{
                                            opacity: 0,
                                            y: -10,
                                            filter: "blur(4px)",
                                        }}
                                        transition={{
                                            duration: reduceMotion ? 0 : 0.35,
                                            ease: EASE,
                                        }}
                                        className="text-sm text-muted-foreground"
                                    >
                                        {LOADING_MESSAGES[step]}
                                        {!done && (
                                            <motion.span
                                                className="text-primary"
                                                animate={
                                                    reduceMotion
                                                        ? undefined
                                                        : {
                                                              opacity: [
                                                                  1, 0.2, 1,
                                                              ],
                                                          }
                                                }
                                                transition={{
                                                    duration: 1,
                                                    repeat: Infinity,
                                                }}
                                            >
                                                .
                                            </motion.span>
                                        )}
                                    </motion.p>
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
