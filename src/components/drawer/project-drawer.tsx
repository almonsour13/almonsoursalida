"use client";

import { projects } from "@/constant/projects";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
    forwardRef,
    useCallback,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from "react";
import EdgeLine from "../decorative/edge-line";
import ContentContainer from "../layout/content-container";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

export type DrawerHandle = {
    open: () => void;
    openWithTitle: (title: string) => void;
    close: () => void;
};

const EASE = [0.32, 0.72, 0, 1] as const;

const ProjectDrawer = forwardRef<DrawerHandle, { onClose?: () => void }>(
    ({ onClose }, ref) => {
        const [open, setOpen] = useState(false);
        const [title, setTitle] = useState("");
        const closeButtonRef = useRef<HTMLButtonElement>(null);
        const triggerRef = useRef<HTMLElement | null>(null);

        const selectedProject = projects.find((p) => p.title === title);

        const show = useCallback(() => {
            triggerRef.current = document.activeElement as HTMLElement | null;
            setOpen(true);
        }, []);

        const handleClose = useCallback(() => {
            setOpen(false);
            onClose?.();
        }, [onClose]);

        useImperativeHandle(
            ref,
            () => ({
                open: show,
                openWithTitle: (next: string) => {
                    if (!next) return;
                    setTitle(next);
                    show();
                },
                close: handleClose,
            }),
            [show, handleClose],
        );

        useEffect(() => {
            if (!open) return;

            const prevOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            closeButtonRef.current?.focus();

            const onKeyDown = (e: KeyboardEvent) => {
                if (e.key === "Escape") handleClose();
            };
            document.addEventListener("keydown", onKeyDown);

            return () => {
                document.body.style.overflow = prevOverflow;
                document.removeEventListener("keydown", onKeyDown);
                triggerRef.current?.focus?.();
            };
        }, [open, handleClose]);

        return (
            <AnimatePresence>
                {open && selectedProject && (
                    <>
                        <motion.div
                            aria-hidden="true"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="fixed inset-0 z-[99] bg-background/60 backdrop-blur-sm"
                            onClick={handleClose}
                        />
                        <div className="pointer-events-none fixed inset-0 z-[100] flex items-end">
                            <motion.div
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="project-drawer-title"
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                exit={{ y: "100%" }}
                                transition={{ duration: 0.8, ease: EASE }}
                                className="pointer-events-auto relative h-[90dvh] w-full overflow-y-auto overscroll-contain bg-background"
                            >
                                <EdgeLine side="top" />
                                <ContentContainer className="z-50 py-4 pb-24 md:py-8">
                                    <div className="flex h-full flex-col gap-4">
                                        <div className="flex w-full items-center justify-between gap-4">
                                            <span className="text-base font-medium text-primary">
                                                Project Details
                                            </span>
                                            <Button
                                                ref={closeButtonRef}
                                                size="icon"
                                                variant="outline"
                                                aria-label="Close project details"
                                                onClick={handleClose}
                                                className="rounded-full"
                                            >
                                                <X
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                />
                                            </Button>
                                        </div>

                                        <div className="flex flex-col gap-4 md:flex-row md:gap-8">
                                            <div className="flex flex-1 flex-col gap-4">
                                                {selectedProject.image && (
                                                    <Card className="aspect-video overflow-hidden p-0">
                                                        <Image
                                                            src={
                                                                selectedProject.image
                                                            }
                                                            alt={`${selectedProject.title} preview`}
                                                            className="h-full w-full object-cover"
                                                            width={1000}
                                                            height={600}
                                                        />
                                                    </Card>
                                                )}
                                            </div>

                                            <div className="flex flex-1 flex-col gap-4">
                                                <div className="flex flex-col gap-4">
                                                    <h2
                                                        id="project-drawer-title"
                                                        className="text-4xl font-medium leading-none tracking-tight text-foreground"
                                                    >
                                                        {selectedProject.title}
                                                    </h2>
                                                    <p className="text-sm leading-normal text-muted-foreground">
                                                        {
                                                            selectedProject.description
                                                        }
                                                    </p>
                                                </div>

                                                <div className="flex flex-col gap-2">
                                                    <h3 className="text-xs text-muted-foreground">
                                                        Technologies used
                                                    </h3>
                                                    <ul className="flex flex-wrap gap-2">
                                                        {selectedProject.tech.map(
                                                            (tech) => (
                                                                <li
                                                                    key={tech}
                                                                    className="rounded border border-border px-3 py-1.5 text-xs font-medium text-foreground"
                                                                >
                                                                    {tech}
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                </div>

                                                {(selectedProject.live ||
                                                    selectedProject.github) && (
                                                    <div className="flex flex-col gap-2">
                                                        <h3 className="text-xs text-muted-foreground">
                                                            Project links
                                                        </h3>
                                                        <div className="flex flex-wrap gap-2">
                                                            {selectedProject.live && (
                                                                <Button asChild>
                                                                    <Link
                                                                        href={
                                                                            selectedProject.live
                                                                        }
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                    >
                                                                        <ArrowUpRight
                                                                            className="h-4 w-4"
                                                                            aria-hidden="true"
                                                                        />
                                                                        <span>
                                                                            View
                                                                            Live
                                                                        </span>
                                                                    </Link>
                                                                </Button>
                                                            )}
                                                            {selectedProject.github && (
                                                                <Button
                                                                    asChild
                                                                    variant="outline"
                                                                >
                                                                    <Link
                                                                        href={
                                                                            selectedProject.github
                                                                        }
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                    >
                                                                        <Github
                                                                            className="h-4 w-4"
                                                                            aria-hidden="true"
                                                                        />
                                                                        <span>
                                                                            Source
                                                                            Code
                                                                        </span>
                                                                    </Link>
                                                                </Button>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </ContentContainer>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        );
    },
);

ProjectDrawer.displayName = "ProjectDrawer";

export default ProjectDrawer;
