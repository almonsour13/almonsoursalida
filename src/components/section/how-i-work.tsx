"use client";

import { useIsDesktop } from "@/hooks/use-is-desktop";
import { cn } from "@/lib/utils";
import {
    AnimatePresence,
    LayoutGroup,
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import {
    Check,
    Code2,
    Compass,
    Gauge,
    Loader2,
    PenTool,
    Rocket,
} from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import TextAnimate from "../animation/text-animate";
import ContentContainer from "../layout/content-container";
import { Card } from "../ui/card";

const STEPS = [
    {
        icon: Compass,
        title: "Plan",
        description:
            "Understand goals, users, and constraints before writing a single line of code.",
    },
    {
        icon: PenTool,
        title: "Design",
        description:
            "Wireframe the structure, then design the interface with real content, not placeholder text.",
    },
    {
        icon: Code2,
        title: "Develop",
        description:
            "Build with clean, typed, maintainable code — feature by feature, with regular check-ins.",
    },
    {
        icon: Gauge,
        title: "Optimize",
        description:
            "Profile performance, close accessibility gaps, and tighten anything that feels slow.",
    },
    {
        icon: Rocket,
        title: "Deliver",
        description:
            "Ship, monitor, and stick around for fixes, iterations, and whatever comes next.",
    },
];

const HEADLINE_WORDS = ["clarity", "speed", "quality", "trust"];
const pad = (n: number) => String(n).padStart(2, "0");

const COMPLETE_AT = 0.97;
const MOBILE_COMPLETE_DELAY = 1200;

type Step = (typeof STEPS)[number];

const StepCard = memo(function StepCard({
    step,
    index,
    isActive = false,
    isDone = false,
    className,
}: {
    step: Step;
    index: number;
    isActive?: boolean;
    isDone?: boolean;
    className?: string;
}) {
    const Icon = step.icon;
    const filled = isActive || isDone;

    return (
        <li
            className={cn("flex", className)}
            aria-current={isActive ? "step" : undefined}
        >
            <Card className="relative flex flex-1 gap-0 overflow-hidden border bg-transparent">
                <AnimatePresence>
                    {isDone && (
                        <motion.div
                            key="done-bg"
                            className="absolute inset-0 rounded bg-primary"
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 1 }}
                            exit={{
                                opacity: 0,
                                transition: {
                                    duration: 1,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            }}
                        />
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {isActive && (
                        <motion.div
                            key="active-bg"
                            className="absolute inset-0 z-10 rounded bg-primary"
                            layoutId="bottomNav"
                            transition={{
                                layout: {
                                    duration: 0.4,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            }}
                        />
                    )}
                </AnimatePresence>

                <div className="z-20 flex flex-1 flex-col gap-4 md:gap-16">
                    <div className="flex justify-between">
                        <span
                            className={cn(
                                "font-mono text-4xl transition-colors duration-300",
                                filled && "text-primary-foreground",
                            )}
                        >
                            {pad(index + 1)}
                        </span>
                        <div
                            className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                                isDone &&
                                    "border-transparent bg-primary-foreground",
                            )}
                        >
                            {isActive ? (
                                <Loader2
                                    aria-hidden="true"
                                    className="h-4 w-4 animate-spin text-primary-foreground"
                                />
                            ) : isDone ? (
                                <Check
                                    aria-hidden="true"
                                    className="h-4 w-4 text-primary"
                                />
                            ) : (
                                <Icon
                                    aria-hidden="true"
                                    className="h-4 w-4 text-primary"
                                />
                            )}
                        </div>
                    </div>

                    <div className="flex flex-1 flex-col gap-2">
                        <h3
                            className={cn(
                                "text-xl font-medium tracking-tight text-foreground transition-colors duration-300",
                                filled && "text-primary-foreground",
                            )}
                        >
                            {step.title}
                        </h3>
                        <p
                            className={cn(
                                "text-sm leading-relaxed text-muted-foreground transition-colors duration-300",
                                filled && "text-primary-foreground/80",
                            )}
                        >
                            {step.description}
                        </p>
                    </div>
                </div>
            </Card>
        </li>
    );
});

function Header() {
    return (
        <div className="relative flex flex-col items-start gap-2 pb-8 md:pb-12">
            <h2 className="text-5xl font-light capitalize leading-tight tracking-tight text-foreground">
                A process built for{" "}
                <TextAnimate
                    words={HEADLINE_WORDS}
                    type="flip"
                    className="text-primary"
                    interval={5000}
                />
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
                Every engagement follows the same five-stage framework —
                transparent, repeatable, and structured to deliver consistent
                results.
            </p>
        </div>
    );
}

export default function HowIWork() {
    const reduceMotion = !!useReducedMotion();
    const isDesktop = useIsDesktop({});
    const horizontal = isDesktop && !reduceMotion;
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLOListElement>(null);
    const listRef = useRef<HTMLOListElement>(null);

    const [distancePx, setDistancePx] = useState(0);
    const [active, setActive] = useState(0);
    const [mobileActive, setMobileActive] = useState(-1);

    useEffect(() => {
        if (!horizontal) {
            setDistancePx(0);
            return;
        }
        const track = trackRef.current;
        if (!track) return;

        const measure = () =>
            setDistancePx(Math.max(0, track.scrollWidth - window.innerWidth));
        measure();

        const ro = new ResizeObserver(measure);
        ro.observe(track);
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [horizontal]);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 26,
        mass: 0.4,
        restDelta: 0.0005,
    });

    const x = useTransform(smoothProgress, [0, 1], [0, -distancePx]);

    useMotionValueEvent(scrollYProgress, "change", (p) => {
        if (!horizontal) return;
        const next =
            p >= COMPLETE_AT
                ? STEPS.length
                : Math.min(
                      STEPS.length - 1,
                      Math.max(0, Math.floor(p * STEPS.length)),
                  );
        setActive((prev) => (prev === next ? prev : next));
    });

    useEffect(() => {
        if (horizontal || reduceMotion) return;
        const list = listRef.current;
        if (!list) return;

        const items = Array.from(list.children);
        let timer: ReturnType<typeof setTimeout> | undefined;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const i = items.indexOf(entry.target);
                    if (i < 0) return;

                    clearTimeout(timer);
                    setMobileActive(i);

                    if (i === items.length - 1) {
                        timer = setTimeout(
                            () => setMobileActive(items.length),
                            MOBILE_COMPLETE_DELAY,
                        );
                    }
                });
            },
            { rootMargin: "-45% 0px -45% 0px" },
        );
        items.forEach((el) => io.observe(el));

        return () => {
            clearTimeout(timer);
            io.disconnect();
        };
    }, [horizontal, reduceMotion]);

    if (!horizontal) {
        return (
            <section id="how-i-work" ref={sectionRef}>
                <ContentContainer>
                    <div className="flex flex-col">
                        <Header />
                        <LayoutGroup>
                            <ol
                                ref={listRef}
                                aria-label="Our process"
                                className="grid gap-2 sm:grid-cols-2"
                            >
                                {STEPS.map((step, i) => (
                                    <StepCard
                                        key={step.title}
                                        step={step}
                                        index={i}
                                        // isActive={
                                        //     !reduceMotion && i === mobileActive
                                        // }
                                        // isDone={
                                        //     reduceMotion || i < mobileActive
                                        // }
                                    />
                                ))}
                            </ol>
                        </LayoutGroup>
                    </div>
                </ContentContainer>
            </section>
        );
    }

    return (
        <section
            id="how-i-work"
            ref={sectionRef}
            style={{ height: `calc(100dvh + ${distancePx}px)` }}
            className="relative"
        >
            <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden">
                <ContentContainer>
                    <Header />
                </ContentContainer>

                <LayoutGroup>
                    <motion.ol
                        ref={trackRef}
                        style={{ x }}
                        aria-label="Our process"
                        className="flex w-max gap-2 will-change-transform"
                    >
                        {STEPS.map((step, i) => (
                            <StepCard
                                key={step.title}
                                step={step}
                                index={i}
                                // isActive={i === active}
                                // isDone={i < active}
                                className={cn(
                                    "w-md shrink-0",
                                    i === 0 && "ml-30",
                                    i === STEPS.length - 1 && "mr-30",
                                )}
                            />
                        ))}
                    </motion.ol>
                </LayoutGroup>
            </div>
        </section>
    );
}
