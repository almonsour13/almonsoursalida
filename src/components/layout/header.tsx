"use client";

import { useObserveSection } from "@/hooks/use-observe-section";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import EdgeLine from "../decorative/edge-line";
import { Button } from "../ui/button";
import ContentContainer from "./content-container";

export const NAV_LINKS = [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    // { label: "How I Work", href: "#how-i-work" },
    { label: "Contact", href: "#contact" },
];

export const normalize = (href: string) =>
    href === "#hero" ? "/" : `/${href}`;

export default function Header() {
    const [open, setOpen] = useState(false);
    const active = useObserveSection();

    return (
        <header
            className="fixed top-0 z-[60] flex w-full items-center justify-center bg-background"
            id="header"
        >
            <EdgeLine side="bottom" />
            <ContentContainer className="relative py-4">
                <div className="flex items-center justify-between gap-4">
                    <nav
                        aria-label="Main"
                        className="hidden items-center gap-6 md:flex"
                    >
                        {NAV_LINKS.map((link) => {
                            const isActive = normalize(link.href) === active;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={isActive ? "page" : undefined}
                                    className={cn(
                                        "rounded text-sm outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring",
                                        isActive
                                            ? "font-medium text-primary"
                                            : "text-muted-foreground",
                                    )}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setOpen((prev) => !prev)}
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        aria-controls="mobile-nav"
                    >
                        {open ? (
                            <X className="h-6 w-6" aria-hidden="true" />
                        ) : (
                            <Menu className="h-6 w-6" aria-hidden="true" />
                        )}
                    </Button>

                    <Button asChild>
                        <Link href="#contact">
                            Get in touch
                            <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                    </Button>
                </div>
            </ContentContainer>
            <DropDownMenu open={open} setOpen={setOpen} active={active} />
        </header>
    );
}

export function DropDownMenu({
    open,
    setOpen,
    active,
}: {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    active: string;
}) {
    const reduceMotion = useReducedMotion();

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
    }, [open, setOpen]);

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        aria-hidden="true"
                        className="fixed inset-0 -z-10 bg-background/60 backdrop-blur-sm md:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.2 }}
                        onClick={() => setOpen(false)}
                    />
                    <motion.div
                        id="mobile-nav"
                        className="absolute left-0 right-0 top-full overflow-hidden bg-background md:hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.25,
                            ease: [0.25, 0.1, 0.25, 1],
                        }}
                    >
                        <nav aria-label="Mobile" className="flex flex-col py-2">
                            {NAV_LINKS.map((link) => {
                                const isActive =
                                    normalize(link.href) === active;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        aria-current={
                                            isActive ? "page" : undefined
                                        }
                                        className={cn(
                                            "px-4 py-2 text-sm outline-none transition-colors hover:text-primary focus-visible:bg-muted/40",
                                            isActive
                                                ? "font-medium text-primary"
                                                : "text-muted-foreground",
                                        )}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </nav>
                        <EdgeLine side="bottom" />
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
