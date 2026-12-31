import Link from "next/link"
import { ArrowUpRight, Cpu } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { OtherProjects } from "@/components/other-projects"
import { SocialSidebar } from "@/components/social-sidebar"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function Home() {
  return (
    <>
      <Navbar />
      <SocialSidebar />
      <main className="mx-auto max-w-6xl">
        <Hero />
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <Experience />
        </ScrollReveal>
        <ScrollReveal>
          <Projects />
        </ScrollReveal>
        <ScrollReveal>
          <section className="px-6 py-4 lg:px-12" aria-label="Build notes">
            <div className="mx-auto max-w-4xl">
              <Link href="/projects/skincare-station" className="group block rounded bg-card p-6 shadow-lg transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-primary sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <Cpu className="h-9 w-9 shrink-0 text-primary" aria-hidden="true" />
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                </div>
                <p className="mt-5 font-mono text-xs text-primary">Build notes / 2025</p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">Raspberry Pi skincare station</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">A tiny touchscreen that displays my morning and evening routines. Hardware, code, and the details that made it work.</p>
                <p className="mt-4 font-mono text-xs text-muted-foreground">Raspberry Pi, JavaScript, Linux · Read the tutorial</p>
              </Link>
            </div>
          </section>
        </ScrollReveal>
        <ScrollReveal>
          <OtherProjects />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  )
}
