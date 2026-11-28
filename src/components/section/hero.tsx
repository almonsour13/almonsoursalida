"use client";

import { socials } from "@/constant/social";
import { PhoneCall } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import TextAnimate from "../animation/text-animate";
import ContentContainer from "../layout/content-container";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

const ROLES = [
    "Full-Stack Developer",
    "Front-End Developer",
    "Back-End Developer",
    "Mobile App Developer",
    "CMS Developer",
    "Automation Developer",
];

export default function Hero() {
    return (
        <ContentContainer>
            <div className="relative pt-24 md:pt-32">
                <div className="flex flex-col gap-6">
                    <Card className="relative flex aspect-square w-40 items-center justify-center overflow-hidden border-0 bg-background p-0">
                        <Image
                            alt="Portrait of AL-Monsour M. Salida"
                            src="/image/profile.png"
                            fill
                            sizes="144px"
                            priority
                            className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                        />
                    </Card>

                    <div className="flex flex-1 flex-col justify-between gap-2 md:gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-base text-muted-foreground md:text-lg">
                                Hey, I&apos;m
                            </span>
                            <h1 className="text-5xl font-light leading-[1.05] tracking-tight text-primary md:text-7xl">
                                <span className="text-primary">
                                    AL-Monsour M. Salida
                                </span>
                            </h1>
                        </div>

                        <p className="text-xl text-foreground md:text-3xl">
                            <span className="text-muted-foreground">
                                I&apos;m a
                            </span>{" "}
                            <TextAnimate
                                words={ROLES}
                                type="slide"
                                className="text-primary"
                            />
                        </p>

                        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                            I specialize in building high-performance web,
                            mobile, and desktop applications — architecting
                            scalable{" "}
                            <span className="text-primary">backends</span>,
                            crafting seamless{" "}
                            <span className="text-primary">frontends</span>, and
                            delivering solutions across{" "}
                            <span className="text-primary">CMS platforms</span>.
                        </p>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            <Button asChild size="lg">
                                <Link href="#contact">
                                    <PhoneCall
                                        className="h-4 w-4"
                                        aria-hidden="true"
                                    />
                                    <span>{"Let's"} Talk</span>
                                </Link>
                            </Button>

                            <div
                                aria-hidden="true"
                                className="mx-1 h-6 w-px bg-border"
                            />

                            <ul className="flex items-center gap-2">
                                {socials.map((social) => (
                                    <li key={social.link}>
                                        <Button
                                            asChild
                                            size="icon"
                                            variant="outline"
                                        >
                                            <Link
                                                href={social.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={
                                                    social.name ?? social.link
                                                }
                                            >
                                                <social.icon
                                                    className="h-4 w-4 text-primary"
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </ContentContainer>
    );
}
