"use client";
import { useObserveSection } from "@/hooks/use-observe-section";
import { cn } from "@/lib/utils";
import {
    AnimatePresence,
    LayoutGroup,
    motion,
    useReducedMotion,
    type Variants,
} from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import EdgeLine from "../decorative/edge-line";
import { NAV_LINKS, normalize } from "../layout/header";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

const EASE = [0.22, 1, 0.36, 1] as const;
const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

export default function MenuButton() {
    const [open, setOpen] = useState(false);
    const active = useObserveSection();
    const reduceMotion = useReducedMotion();

    // Panel wipes down/up with a clip-path; children fade and stagger.
    // Exit: items leave in reverse order first, then the panel wipes away.
    const { panel, item } = useMemo(() => {
        if (reduceMotion) {
            const panel: Variants = {
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { duration: 0.15 } },
                exit: { opacity: 0, transition: { duration: 0.15 } },
            };
            const item: Variants = {
                hidden: { opacity: 1 },
                show: { opacity: 1 },
                exit: { opacity: 1 },
            };
            return { panel, item };
        }

        const panel: Variants = {
            hidden: { clipPath: "inset(0% 0% 100% 0%)" },
            show: {
                clipPath: "inset(0% 0% 0% 0%)",
                transition: {
                    duration: 0.5,
                    ease: EASE_IN_OUT,
                    when: "beforeChildren",
                    delayChildren: 0.05,
                    staggerChildren: 0.05,
                },
            },
            exit: {
                clipPath: "inset(0% 0% 100% 0%)",
                transition: {
                    duration: 0.45,
                    ease: EASE_IN_OUT,
                    delay: 0.12,
                    staggerChildren: 0.02,
                    staggerDirection: -1,
                },
            },
        };
        const item: Variants = {
            hidden: { opacity: 0, y: 16 },
            show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.35, ease: EASE },
            },
            exit: {
                opacity: 0,
                y: -10,
                transition: { duration: 0.15, ease: "easeIn" },
            },
        };
        return { panel, item };
    }, [reduceMotion]);

    // Scroll lock, Escape, close on desktop resize. Restored on close/unmount.
    useEffect(() => {
        if (!open) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        const handleResize = () => {
            if (window.innerWidth >= 768) setOpen(false);
        };

        window.addEventListener("keydown", handleKey);
        window.addEventListener("resize", handleResize);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKey);
            window.removeEventListener("resize", handleResize);
        };
    }, [open]);

    return (
        <>
            <Button
                type="button"
                variant="outline"
                size="icon"
                className="fixed right-4 top-24 z-50 rounded-full md:right-8 md:top-32"
                onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="site-menu"
            >
                <motion.span
                    className="flex"
                    animate={{ rotate: open ? 90 : 0 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.3,
                        ease: EASE,
                    }}
                >
                    {open ? (
                        <X className="h-4 w-4" aria-hidden="true" />
                    ) : (
                        <Menu className="h-4 w-4" aria-hidden="true" />
                    )}
                </motion.span>
            </Button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="site-menu"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Site navigation"
                        className="fixed inset-0 z-40 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-background/80 backdrop-blur-sm px-4 pb-8 pt-24 md:px-8"
                        variants={panel}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                    >
                        <motion.div
                            variants={item}
                            className="flex flex-col items-start gap-2 pb-8"
                        >
                            <h2 className="text-5xl font-light capitalize leading-tight tracking-tight text-foreground">
                                Navigate{" "}
                                <span className="text-primary">on</span>
                            </h2>
                            <p className="text-sm text-muted-foreground md:text-base">
                                Jump to any section of the page.
                            </p>
                        </motion.div>

                        <LayoutGroup>
                            <nav
                                aria-label="Sections"
                                className="flex flex-col gap-2"
                            >
                                {NAV_LINKS.map((link) => {
                                    const isActive =
                                        normalize(link.href) === active;

                                    return (
                                        <motion.div
                                            key={link.href}
                                            variants={item}
                                        >
                                            <Link
                                                href={link.href}
                                                onClick={() => setOpen(false)}
                                                aria-current={
                                                    isActive
                                                        ? "page"
                                                        : undefined
                                                }
                                                className="group block rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                            >
                                                <Card className="relative flex-row items-center justify-between gap-0 overflow-hidden border transition-colors group-hover:bg-muted/40">
                                                    {isActive && (
                                                        <motion.div
                                                            aria-hidden="true"
                                                            layoutId="menuHighlight"
                                                            className="absolute inset-0 z-10 bg-primary"
                                                            transition={{
                                                                layout: {
                                                                    duration:
                                                                        reduceMotion
                                                                            ? 0
                                                                            : 0.4,
                                                                    ease: EASE,
                                                                },
                                                            }}
                                                        />
                                                    )}

                                                    <span
                                                        className={cn(
                                                            "z-20 flex-1 text-xl font-medium tracking-tight text-foreground transition-colors",
                                                            isActive &&
                                                                "text-primary-foreground",
                                                        )}
                                                    >
                                                        {link.label}
                                                    </span>

                                                    <ArrowRight
                                                        aria-hidden="true"
                                                        className={cn(
                                                            "z-20 h-6 w-6 text-primary transition-all duration-200 group-hover:translate-x-1",
                                                            isActive &&
                                                                "text-primary-foreground",
                                                        )}
                                                    />
                                                </Card>
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </nav>
                        </LayoutGroup>

                        <EdgeLine side="bottom" />
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
