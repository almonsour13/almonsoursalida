"use client";
import { contact_info } from "@/constant/contact-info";
import { socials } from "@/constant/social";
import { cn } from "@/lib/utils";
import { Loader2, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useId, useRef, useState } from "react";
import TextAnimate from "../animation/text-animate";
import HangingIcons from "../decorative/hanging-icons";
import ContentContainer from "../layout/content-container";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

const HEADLINE_WORDS = [" work ", " build ", " create ", " start "];

type Status = "idle" | "success" | "invalid" | "error";

function ContactContent() {
    const searchParams = useSearchParams();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<Status>("idle");
    const [subject, setSubject] = useState("");
    const formRef = useRef<HTMLFormElement>(null);
    const uid = useId();

    const ids = {
        name: `${uid}-name`,
        email: `${uid}-email`,
        subject: `${uid}-subject`,
        message: `${uid}-message`,
    };

    // Prefill the subject from ?service=...
    useEffect(() => {
        const service = searchParams.get("service");
        if (service) setSubject(service);
    }, [searchParams]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = formRef.current;
        if (!form || isSubmitting) return;

        const data = new FormData(form);
        const payload = {
            fullName: String(data.get("fullName") ?? "").trim(),
            email: String(data.get("email") ?? "").trim(),
            subject: String(data.get("subject") ?? "").trim(),
            message: String(data.get("message") ?? "").trim(),
        };

        if (Object.values(payload).some((v) => !v)) {
            setStatus("invalid");
            return;
        }

        setIsSubmitting(true);
        setStatus("idle");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                body: JSON.stringify(payload),
                headers: { "Content-Type": "application/json" },
            });
            if (!res.ok) throw new Error("Failed to send");

            setStatus("success");
            form.reset();
            setSubject(""); // controlled input: reset() alone won't clear it
        } catch (error) {
            console.error("Submission error:", error);
            setStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <ContentContainer id="contact">
            <div className="relative flex flex-col">
                <div className="grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] pb-8 md:pb-12">
                    <div className="relative">
                        <div className="sticky top-4 flex flex-col items-start gap-2">
                            <h2 className="text-4xl md:text-5xl font-light capitalize leading-tight tracking-tight text-foreground">
                                {"Let's "}
                                <TextAnimate
                                    words={HEADLINE_WORDS}
                                    type="blur"
                                    className="text-primary"
                                    interval={5000}
                                />{" "}
                                together
                            </h2>
                            <p className="max-w-xl text-sm text-muted-foreground md:text-base">
                                Every great project starts with a conversation.
                                Ready to bring your ideas to life? Reach out and{" "}
                                {"let's"} talk through what {"you're"} building.
                            </p>
                        </div>
                    </div>
                    <HangingIcons />
                </div>

                <div className="flex flex-col-reverse gap-2 md:flex-row">
                    <div className="flex flex-col gap-2 md:flex-2">
                        <Card className="gap-0 overflow-hidden border p-0">
                            <p className="border-b border-border p-4 text-sm text-muted-foreground">
                                Prefer a direct line?
                            </p>
                            {contact_info.map((info, i) => {
                                const external = info.type === "Location";
                                return (
                                    <Link
                                        key={info.type}
                                        href={info.href}
                                        target={external ? "_blank" : undefined}
                                        rel={
                                            external
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        className={cn(
                                            "group flex items-center gap-3 p-4 outline-none transition-colors hover:bg-muted/40 focus-visible:bg-muted/40",
                                            i !== contact_info.length - 1 &&
                                                "border-b border-border",
                                        )}
                                    >
                                        <info.icon
                                            aria-hidden="true"
                                            className="h-5 w-5 shrink-0 text-primary"
                                        />
                                        <div className="flex min-w-0 flex-col">
                                            <span className="text-xs text-muted-foreground">
                                                {info.type}
                                            </span>
                                            <span className="truncate text-sm font-medium text-foreground">
                                                {info.value}
                                            </span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </Card>

                        <div className="flex flex-wrap items-center gap-2">
                            <span className="mr-2 text-sm text-muted-foreground">
                                Elsewhere
                            </span>
                            {socials.map((social) => (
                                <Button
                                    key={social.link}
                                    asChild
                                    size="icon"
                                    variant="outline"
                                >
                                    <Link
                                        href={social.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name ?? social.link}
                                    >
                                        <social.icon
                                            aria-hidden="true"
                                            className="h-4 w-4 text-primary"
                                        />
                                    </Link>
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="h-full md:flex-3">
                        <Card className="overflow-hidden">
                            <form
                                ref={formRef}
                                onSubmit={handleSubmit}
                                aria-busy={isSubmitting}
                                className="flex flex-col gap-4"
                            >
                                <div className="flex flex-col gap-2 border-b border-border pb-4">
                                    <div className="flex items-center gap-2">
                                        <MessageSquare
                                            aria-hidden="true"
                                            className="h-6 w-6 text-primary"
                                        />
                                        <h3 className="text-lg font-medium tracking-wide text-foreground">
                                            Send a Message
                                        </h3>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        Fill out the form below and {"I'll"} get
                                        back to you as soon as possible.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3 md:flex-row">
                                    <div className="flex-1 space-y-2">
                                        <Label htmlFor={ids.name}>
                                            Full Name
                                        </Label>
                                        <Input
                                            id={ids.name}
                                            className="h-10"
                                            type="text"
                                            name="fullName"
                                            autoComplete="name"
                                            placeholder="Your full name"
                                            required
                                        />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <Label htmlFor={ids.email}>
                                            Email Address
                                        </Label>
                                        <Input
                                            id={ids.email}
                                            className="h-10"
                                            type="email"
                                            name="email"
                                            autoComplete="email"
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Label htmlFor={ids.subject}>Subject</Label>
                                    <Input
                                        id={ids.subject}
                                        className="h-10"
                                        type="text"
                                        name="subject"
                                        placeholder="Project inquiry, collaboration, or general question"
                                        value={subject}
                                        onChange={(e) =>
                                            setSubject(e.target.value)
                                        }
                                        required
                                    />
                                </div>

                                <div className="flex flex-1 flex-col gap-2">
                                    <Label htmlFor={ids.message}>Message</Label>
                                    <Textarea
                                        id={ids.message}
                                        name="message"
                                        className="min-h-[120px] flex-1"
                                        placeholder="Tell me about your project, timeline, and any specific requirements..."
                                        required
                                    />
                                </div>

                                <Button
                                    disabled={isSubmitting}
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-2 rounded"
                                    size="lg"
                                >
                                    {isSubmitting && (
                                        <Loader2
                                            aria-hidden="true"
                                            className="h-4 w-4 animate-spin"
                                        />
                                    )}
                                    <span>
                                        {isSubmitting
                                            ? "Sending..."
                                            : "Send Message"}
                                    </span>
                                </Button>
                                {status !== "idle" && (
                                    <div role="status" aria-live="polite">
                                        {status === "success" && (
                                            <p className="text-sm text-primary">
                                                Message sent — {"I'll"} get back
                                                to you soon.
                                            </p>
                                        )}
                                        {status === "invalid" && (
                                            <p className="text-sm text-destructive">
                                                Please fill out all fields.
                                            </p>
                                        )}
                                        {status === "error" && (
                                            <p className="text-sm text-destructive">
                                                Something went wrong sending
                                                your message. Please try again.
                                            </p>
                                        )}
                                    </div>
                                )}
                            </form>
                        </Card>
                    </div>
                </div>
            </div>
        </ContentContainer>
    );
}

// useSearchParams() needs a Suspense boundary or `next build` fails while
// prerendering the page. The fallback keeps the #contact anchor in the DOM.
export default function Contact() {
    return (
        <Suspense fallback={<div id="contact" />}>
            <ContactContent />
        </Suspense>
    );
}
