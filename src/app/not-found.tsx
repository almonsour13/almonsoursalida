"use client";

import TextAnimate from "@/components/animation/text-animate";
import ContentContainer from "@/components/layout/content-container";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Home } from "lucide-react";
import Link from "next/link";

const LOST_WORDS = ["missing", "lost", "moved", "gone"];
const EASE = [0.22, 1, 0.36, 1] as const;

export default function NotFound() {
    const reduceMotion = useReducedMotion();

    return (
        <main className="flex min-h-dvh items-center justify-center">
            <ContentContainer id="not-found">
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex flex-col items-center gap-8 text-center"
                >
                    <p
                        aria-hidden="true"
                        className="select-none text-[30vw] font-light leading-none tracking-tight text-foreground md:text-[10rem]"
                    >
                        4<span className="text-primary">0</span>4
                    </p>

                    <div className="flex flex-col items-center gap-2">
                        <h1 className="text-2xl font-light tracking-tight text-foreground md:text-3xl">
                            <span className="sr-only">
                                404. Page not found.
                            </span>
                            <span aria-hidden="true">
                                This page is{" "}
                                <TextAnimate
                                    words={LOST_WORDS}
                                    type="fade"
                                    className="text-primary"
                                    interval={3500}
                                />
                            </span>
                        </h1>
                        <p className="max-w-md text-sm text-muted-foreground md:text-base">
                            The link may be broken, or the page may have been
                            moved or removed.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                        <Button asChild>
                            <Link href="/">
                                <Home className="h-4 w-4" aria-hidden="true" />
                                Back to home
                            </Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/#contact">
                                Contact me
                                <ArrowUpRight
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </ContentContainer>
        </main>
    );
}
