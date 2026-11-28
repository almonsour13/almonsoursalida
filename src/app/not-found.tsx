"use client";

import TextAnimate from "@/components/animation/text-animate";
import ContentContainer from "@/components/layout/content-container";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowUpRight, Home } from "lucide-react";
import Link from "next/link";

const LOST_WORDS = ["missing", "lost", "moved", "gone"];

export default function NotFound() {
    return (
        <div className="h-screen flex justify-center items-center">
            <ContentContainer id="not-found">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="relative items-center gap-8 overflow-hidden text-center">
                        <p
                            aria-hidden="true"
                            className="relative z-10 select-none text-[30vw] font-light leading-none tracking-tight text-foreground md:text-[10rem]"
                        >
                            4<span className="text-primary">0</span>4
                        </p>
                        <div className="relative z-10 flex flex-col items-center gap-2">
                            <h1 className="text-2xl font-light tracking-tight text-foreground md:text-3xl">
                                This page is{" "}
                                <TextAnimate
                                    words={LOST_WORDS}
                                    type="fade"
                                    className="text-primary"
                                    interval={3500}
                                />
                            </h1>
                            <p className="max-w-md text-sm text-muted-foreground md:text-base">
                                The link may be broken, or the page may have
                                been moved or removed.
                            </p>
                        </div>
                        <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 pt-2">
                            <Link href="/">
                                <Button>
                                    <Home className="h-4 w-4" />
                                    Back to home
                                </Button>
                            </Link>
                            <Link href="/#contact">
                                <Button variant="outline">
                                    Contact me
                                    <ArrowUpRight className="h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </ContentContainer>
        </div>
    );
}
