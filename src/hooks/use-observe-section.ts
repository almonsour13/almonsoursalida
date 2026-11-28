import { useEffect, useRef, useState } from "react";

const SECTION_IDS = [
    "hero",
    "services",
    "projects",
    "skills",
    "how-i-work",
    "contact",
];

const TOP_OFFSET = 80; // px, treat as "hero" above this
const BOTTOM_OFFSET = 4; // px, treat as "last section" within this of the bottom

const toKey = (id: string) => (id === "hero" ? "/" : `/#${id}`);

export const useObserveSection = () => {
    const [active, setActive] = useState("/");
    const current = useRef("/");

    useEffect(() => {
        const elements = SECTION_IDS.map((id) =>
            document.getElementById(id),
        ).filter((el): el is HTMLElement => el !== null);

        if (!elements.length) return;

        const lastId = elements[elements.length - 1].id;

        const update = (id: string) => {
            const key = toKey(id);
            if (current.current === key) return; // dedupe state + history calls
            current.current = key;
            setActive(key);

            // Keep the query string (e.g. ?service=...) and Next's history state
            const { pathname, search } = window.location;
            const hash = id === "hero" ? "" : `#${id}`;
            window.history.replaceState(
                window.history.state,
                "",
                `${pathname}${search}${hash}`,
            );
        };

        // A section is active while it crosses a thin band near the viewport's
        // middle, so tall and short sections both work.
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) update(entry.target.id);
                });
            },
            { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
        );
        elements.forEach((el) => observer.observe(el));

        // Edge cases the band can miss: very top, and a short last section
        let frame = 0;
        const onScroll = () => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                const { scrollY, innerHeight } = window;
                const atBottom =
                    scrollY + innerHeight >=
                    document.documentElement.scrollHeight - BOTTOM_OFFSET;

                if (scrollY < TOP_OFFSET) update("hero");
                else if (atBottom) update(lastId);
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    return active;
};
