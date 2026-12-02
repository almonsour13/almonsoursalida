"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import DotSprayTexture from "../decorative/dot-spray-texture";
import GradientDotGrid from "../decorative/gradient-dot-grid";
import HangingIcons from "../decorative/hanging-icons";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
export default function CTA() {
    return (
        <section
            aria-labelledby="cta-heading"
            className="relative w-full md:px-4 flex items-center justify-center"
        >
            <Card className="max-w-7xal relative grid gap-8 overflow-hiddaen rounded-none border-none bg-primary p-4 py-8 text-primary-foreground md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center md:gap-12 md:rounded-md md:p-8 md:py-16">
                <GradientDotGrid
                    className="z-10"
                    color="--primary-foreground"
                />
                <DotSprayTexture
                    className="absolute inset-0 z-10 pointer-events-none hidden md:block"
                    activeColor="--primary-foreground"
                />

                {/* Text */}
                <div className="relative z-20 flex flex-col items-start gap-4">
                    <h2
                        id="cta-heading"
                        className="text-4xl font-light capitalize leading-tight tracking-tight md:text-6xl"
                    >
                        {"Let's"} build something without boundaries
                    </h2>
                    <p className="max-w-xl text-base leading-relaxed text-primary-foreground/80">
                        Every great project starts with a conversation — reach
                        out and {"let's"} talk through what {"you're"} building.
                    </p>
                    <Button
                        asChild
                        size="lg"
                        className="bg-primary-foreground text-primary hover:bg-primary-foreground/80"
                    >
                        <Link href="#contact">
                            Get in touch
                            <ArrowUpRight size={14} />
                        </Link>
                    </Button>
                </div>

                <HangingIcons />
            </Card>
        </section>
    );
}
