import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { HeroImageRotator } from "@/components/hero-image-rotator"
import { ResumeDownload } from "@/components/resume-download"

const focusAreas = ["Cybersecurity", "IT support", "Community building"]

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative scroll-mt-28 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800 shadow-sm dark:bg-slate-950/80 dark:text-emerald-300">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
          Cybersecurity · IT support · community
        </p>

        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-slate-600 dark:text-slate-300">HELLO, I&apos;M</p>
        <h1 id="hero-title" className="mx-auto inline-block border-2 border-blue-500 px-5 py-2 text-5xl font-black uppercase leading-none tracking-tight text-slate-950 shadow-[5px_5px_0_0_rgba(16,185,129,0.28)] sm:px-8 sm:py-4 sm:text-7xl lg:text-8xl dark:text-white">
          Thokozile
        </h1>
        <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-slate-600 dark:text-slate-300">Chama Msoni</p>

        <h2 className="mx-auto mt-8 max-w-4xl text-balance text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl lg:text-6xl dark:text-white">
          I make technology <span className="text-gradient-blue-green">work for people.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg dark:text-slate-300">
          Final-year Cyber Security student, IT practitioner, and technology community builder. I connect people,
          process, and technology, turning complex technical challenges into practical, secure solutions for the
          communities and organisations they serve.
        </p>

        <ul aria-label="Areas of focus" className="mt-7 flex flex-wrap justify-center gap-2">
          {focusAreas.map((area, index) => (
            <li
              key={area}
              className={`rounded-sm border px-3 py-1.5 text-sm font-semibold ${
                index === 0
                  ? "border-blue-500/40 bg-blue-500/10 text-blue-800 dark:text-blue-200"
                  : index === 1
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                    : "border-slate-400/40 bg-white/70 text-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
              }`}
            >
              {area}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="#projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-gradient-blue-green px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Explore my work <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link
            href="mailto:msonithokozile@gmail.com"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-slate-400 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:bg-slate-950/70 dark:text-white"
          >
            Contact me <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <section aria-label="Resume resources" className="mx-auto mt-12 sm:mt-16">
          <HeroImageRotator />
          <div className="-mt-[34rem] flex min-h-[34rem] items-center justify-center px-4 pb-8 sm:-mt-[28rem] sm:min-h-[28rem]">
            <ResumeDownload
              resumeUrl="https://docs.google.com/document/d/1j7VDXhcyHmkZ2ZyaToRYcDr4oQeVNqkx/edit"
              className="relative z-10 w-full max-w-2xl"
            />
          </div>
        </section>
      </div>
    </section>
  )
}
