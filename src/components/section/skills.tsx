"use client";

import { skills } from "@/constant/skills";
import { cn } from "@/lib/utils";
import { useRef } from "react";
import TextAnimate from "../animation/text-animate";
import { MarqueeCarousel } from "../common/marquee-carousel";
import ContentContainer from "../layout/content-container";
import { Card } from "../ui/card";

const STACK_WORDS = ["Stacks", "Tools", "Skills"];

function sanitizeIcon(icon: string) {
    return icon.replace(/<path(?![^>]*fill=)/g, '<path fill="currentColor"');
}

const SKILLS = skills.map((skill) => ({
    ...skill,
    icon: sanitizeIcon(skill.icon),
}));

type Skill = (typeof SKILLS)[number];

function Tooltip({ children }: { children: React.ReactNode }) {
    return (
        <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-7 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
            {children}
        </span>
    );
}
function renderSkill(skill: Skill, i: number) {
    return (
        <Card
            key={`${skill.name}-${i}`}
            className={cn(
                "group relative flex size-28 shrink-0 items-center justify-center border transition-colors hover:bg-muted/40 md:size-36",
            )}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none h-10 w-10 text-primary transition-transform duration-200 group-hover:scale-110"
                dangerouslySetInnerHTML={{ __html: skill.icon }}
            />
            <span className="sr-only">{skill.name}</span>
            <Tooltip>{skill.name}</Tooltip>
        </Card>
    );
}

export default function Skills() {
    const sectionRef = useRef<HTMLDivElement>(null);

    return (
        <ContentContainer id="skills">
            <div ref={sectionRef} className="relative flex flex-col">
                <div className="relative flex flex-col items-start gap-2 pb-8 md:pb-12">
                    <h2 className="text-4xl md:text-5xl font-light capitalize leading-tight tracking-tight text-foreground">
                        Tech{" "}
                        <TextAnimate
                            words={STACK_WORDS}
                            className="text-primary"
                            interval={5000}
                        />
                    </h2>
                    <p className="text-sm text-muted-foreground md:text-base">
                        A curated collection of languages, frameworks, and tools
                        I use to architect scalable backends, design responsive
                        interfaces, and build high-performance web and mobile
                        solutions.
                    </p>
                </div>

                <div className=" flex flex-col gap-2">
                    <MarqueeCarousel
                        items={SKILLS}
                        speedPerSec={1}
                        direction="left"
                        renderItem={renderSkill}
                    />
                    <MarqueeCarousel
                        items={SKILLS}
                        speedPerSec={1}
                        direction="right"
                        renderItem={renderSkill}
                    />
                </div>
            </div>
        </ContentContainer>
    );
}
