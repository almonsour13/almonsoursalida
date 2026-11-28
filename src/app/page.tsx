import MenuButton from "@/components/common/menu-button";
import ScrollToTopButton from "@/components/common/scroll-down-button";
import ThemeToggle from "@/components/common/theme-toggle";
import CursorCircle from "@/components/effects/cursor-circle";
import Footer from "@/components/layout/footer";
import Contact from "@/components/section/contact";
import CTA from "@/components/section/cta";
import Hero from "@/components/section/hero";
import HowIWork from "@/components/section/how-i-work";
import Projects from "@/components/section/projects";
import Services from "@/components/section/services";
import Skills from "@/components/section/skills";

export default function Home() {
    return (
        <div className="relative flex flex-col gap-24 md:gap-32">
            <main className="flex flex-col gap-24 md:gap-32">
                <Hero />
                <Services />
                <Projects />
                <Skills />
                <HowIWork />
                <CTA />
                <Contact />
            </main>

            <Footer />

            {/* Fixed UI */}
            <CursorCircle />
            <ScrollToTopButton />
            <ThemeToggle />
            <MenuButton />
        </div>
    );
}
