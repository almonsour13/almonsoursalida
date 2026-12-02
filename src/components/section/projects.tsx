"use client";

import { projects } from "@/constant/projects";
import { useCursorPosition } from "@/hooks/use-cursor-position";
import {
    AnimatePresence,
    motion,
    useMotionValue,
    useSpring,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Expand } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import TextAnimate from "../animation/text-animate";
import ProjectDrawer, { DrawerHandle } from "../drawer/project-drawer";
import ContentContainer from "../layout/content-container";
import { Card } from "../ui/card";

const BUILT_WITH_WORDS = ["Passion", "Precision", "Purpose", "Persistence"];
const FEATURED_PROJECTS = projects.filter((p) => p.isFeatured === true);
const CURSOR_SIZE = 64;
const CURSOR_OFFSET = CURSOR_SIZE / 2;
const MAX_TECH = 4;

export default function Projects() {
    const projectDrawerRef = useRef<DrawerHandle>(null);
    const { mousePosition, isHovering } = useCursorPosition({
        targetElementId: ["project-image-wrapper"],
    });

    const x = useMotionValue(mousePosition.x - CURSOR_OFFSET);
    const y = useMotionValue(mousePosition.y - CURSOR_OFFSET);
    const springConfig = { damping: 28, stiffness: 380, mass: 0.4 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    useEffect(() => {
        x.set(mousePosition.x - CURSOR_OFFSET);
        y.set(mousePosition.y - CURSOR_OFFSET);
    }, [mousePosition.x, mousePosition.y, x, y]);

    const openProject = (title: string) =>
        projectDrawerRef.current?.openWithTitle(title);

    return (
        <>
            <ContentContainer id="projects">
                <div className="flex flex-col">
                    <div className="relative flex flex-col items-start gap-2 pb-8 md:pb-12">
                        <h2 className="text-4xl md:text-5xl font-light capitalize leading-tight tracking-tight text-foreground">
                            Built With{" "}
                            <TextAnimate
                                words={BUILT_WITH_WORDS}
                                type="blur"
                                className="hidden text-primary md:block"
                                interval={5000}
                            />
                            <span className="md:hidden">Passion</span>
                        </h2>
                        <p className="text-sm text-muted-foreground md:text-base">
                            A selection of full stack applications showcasing my
                            ability to build responsive frontends, robust
                            backends, and seamless user experiences.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <div className="relative grid gap-2 md:grid-cols-2">
                            <AnimatePresence>
                                {isHovering && (
                                    <motion.div
                                        aria-hidden="true"
                                        className="pointer-events-none fixed left-0 top-0 z-[99] hidden h-16 w-16 items-center justify-center rounded-full bg-primary md:flex"
                                        style={{ x: springX, y: springY }}
                                        initial={{ opacity: 0, scale: 0.6 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.6 }}
                                        transition={{
                                            duration: 0.2,
                                            ease: "easeOut",
                                        }}
                                    >
                                        <Expand className="h-6 w-6 text-primary-foreground" />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {FEATURED_PROJECTS.map((project, i) => {
                                const tech: string[] = project.tech ?? [];
                                const shown = tech.slice(0, MAX_TECH);
                                const extra = tech.length - shown.length;
                                return (
                                    <Card
                                        key={project.title}
                                        id="project-image-wrapper"
                                        role="button"
                                        tabIndex={0}
                                        aria-label={`Open ${project.title} details`}
                                        onClick={() =>
                                            openProject(project.title)
                                        }
                                        onKeyDown={(e) => {
                                            if (
                                                e.key === "Enter" ||
                                                e.key === " "
                                            ) {
                                                e.preventDefault();
                                                openProject(project.title);
                                            }
                                        }}
                                        className="group relative cursor-pointer overflow-hidden border outline-none transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <ArrowUpRight
                                            size={20}
                                            aria-hidden="true"
                                            className="absolute right-3 top-3 z-10 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                                        />
                                        <div className="flex flex-col gap-2">
                                            <span className="font-mono text-lg font-medium text-muted-foreground">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="text-lg font-medium tracking-normal text-foreground transition-colors group-hover:text-primary md:text-xl">
                                                {project.title}
                                            </h3>
                                            <p className="line-clamp-3 max-w-md text-sm text-muted-foreground">
                                                {project.description}
                                            </p>
                                        </div>
                                        {shown.length > 0 && (
                                            <ul className="flex flex-wrap gap-2">
                                                {shown.map((t) => (
                                                    <li
                                                        key={t}
                                                        className="rounded border border-dashed border-border px-2 py-1 text-xs font-medium text-foreground"
                                                    >
                                                        {t}
                                                    </li>
                                                ))}
                                                {extra > 0 && (
                                                    <li className="rounded border border-dashed border-border px-2 py-1 text-xs text-muted-foreground">
                                                        +{extra}
                                                    </li>
                                                )}
                                            </ul>
                                        )}
                                    </Card>
                                );
                            })}
                        </div>

                        <div className="flex items-center justify-end">
                            <Link
                                href="https://github.com/almonsour013"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-muted-foreground hover:text-primary"
                            >
                                <span className="text-sm">More on GitHub</span>
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </ContentContainer>
            <ProjectDrawer ref={projectDrawerRef} />
        </>
    );
}
