"use client";

import { services } from "@/constant/services";
import { cn } from "@/lib/utils";
import {
    ArrowUpRight,
    LayoutTemplate,
    Lightbulb,
    Sparkles,
    Wrench,
} from "lucide-react";
import Link from "next/link";
import TextAnimate from "../animation/text-animate";
import GradientDotGrid from "../decorative/gradient-dot-grid";
import ContentContainer from "../layout/content-container";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

const SOLUTIONS = [
    {
        icon: Lightbulb,
        title: "Build your idea",
        description:
            "Turn your idea into a working website, application, or digital product.",
    },
    {
        icon: Wrench,
        title: "Improve your existing app",
        description:
            "Add features, fix issues, and improve existing projects and systems.",
    },
    {
        icon: LayoutTemplate,
        title: "Create a better experience",
        description:
            "Build clean, responsive interfaces that are simple and easy to use.",
    },
];

const OFFER_WORDS = ["Offer", "Build", "Ship", "Deliver"];
const VISIBLE_SERVICES = services.filter((s) => s.visible);

export default function Services() {
    return (
        <ContentContainer id="services" className="relative">
            <div className="flex flex-col">
                <div className="relative flex flex-col items-start gap-2 pb-8 md:pb-12">
                    <h2 className="text-5xl font-light capitalize leading-tight tracking-tight text-foreground">
                        What I{" "}
                        <TextAnimate
                            words={OFFER_WORDS}
                            type="fade"
                            className="text-primary"
                            interval={5000}
                        />
                    </h2>
                    <p className="text-sm text-muted-foreground md:text-base">
                        Discover expert-crafted solutions to elevate your
                        digital experience — from front-end finesse to back-end
                        mastery.
                    </p>
                </div>

                <div className="flex flex-col gap-2">
                    <div className="grid gap-2 md:grid-cols-12">
                        {/* CTA */}
                        <div className="relative order-2 md:order-1 md:col-span-4">
                            <Card className="top-4 flex flex-col justify-between gap-4 overflow-hidden border-none bg-primary p-4 md:sticky md:min-h-80 md:p-6">
                                <GradientDotGrid
                                    className="z-10"
                                    color="--primary-foreground"
                                />
                                <div className="relative z-20 flex flex-col gap-4">
                                    <Sparkles
                                        aria-hidden="true"
                                        className="h-6 w-6 text-primary-foreground/90"
                                    />
                                    <h3 className="text-4xl font-light capitalize leading-tight tracking-tight text-primary-foreground">
                                        Not sure what you need?
                                    </h3>
                                    <p className="text-base leading-relaxed text-primary-foreground/80">
                                        Tell me what {"you're"} building and{" "}
                                        {"I'll"} point you to the right approach
                                        — no obligation, just a conversation.
                                    </p>
                                    <Button
                                        asChild
                                        size="lg"
                                        className="w-fit bg-primary-foreground text-primary hover:bg-primary-foreground/80"
                                    >
                                        <Link href="#contact">
                                            Start a conversation
                                            <ArrowUpRight
                                                size={14}
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </Button>
                                </div>
                            </Card>
                        </div>

                        {/* Service rows */}
                        <ul className="order-1 flex flex-col gap-2 md:order-2 md:col-span-8">
                            {VISIBLE_SERVICES.map((service, i) => (
                                <li key={service.title}>
                                    <Link
                                        href={`?service=${encodeURIComponent(
                                            service.title,
                                        )}#contact`}
                                        className="group block rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <Card className="flex-row items-start md:items-center gap-4 transition-colors group-hover:bg-muted/40">
                                            <span className="hidden w-8 shrink-0 font-mono text-lg text-muted-foreground transition-colors sm:block">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>

                                            <div className="relative flex size-16 shrink-0 items-center justify-center rounded border border-dashed border-border transition-colors">
                                                <service.icon
                                                    className="h-6 w-6 shrink-0 text-primary transition-colors "
                                                    strokeWidth={1.5}
                                                    aria-hidden="true"
                                                />
                                            </div>

                                            <div className="flex min-w-0 flex-1 flex-col gap-1">
                                                <h3 className="text-base font-medium text-foreground transition-colors">
                                                    {service.title}
                                                </h3>
                                                <p className="text-sm text-muted-foreground transition-colors">
                                                    {service.description}
                                                </p>
                                            </div>

                                            <ArrowUpRight
                                                size={20}
                                                aria-hidden="true"
                                                className="shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground"
                                            />
                                        </Card>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* How I can help */}
                    <Card className="hidden overflow-hidden border p-0 md:grid-cols-3">
                        {SOLUTIONS.map((solution, i) => {
                            const Icon = solution.icon;

                            return (
                                <div
                                    key={solution.title}
                                    className={cn(
                                        "flex flex-col gap-2 bg-background p-4",
                                        i > 0 &&
                                            "border-t border-border md:border-l md:border-t-0",
                                    )}
                                >
                                    <Icon
                                        aria-hidden="true"
                                        className="h-6 w-6 text-primary"
                                    />
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-base font-medium text-foreground">
                                            {solution.title}
                                        </h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            {solution.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </Card>
                </div>
            </div>
        </ContentContainer>
    );
}
