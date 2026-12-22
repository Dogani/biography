import { profile } from '../data/profile'
import { CodeIcon, PinIcon } from './Icons'

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl scroll-mt-16 px-6 py-24">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        {/* Left column: heading + quick facts */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            About Me
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineer at heart,
            <br />
            developer by trade.
          </h2>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                <CodeIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Full-stack development</p>
                <p className="mt-1 text-sm text-slate-400">
                  React front-ends, ASP.NET and Node.js APIs, Python automation.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-300">
                <PinIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Where I work</p>
                <p className="mt-1 text-sm text-slate-400">{profile.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: bio paragraphs */}
        <div className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
          {profile.about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <div className="pt-2">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
            >
              See where I have worked
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
