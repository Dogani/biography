import { experience } from '../data/profile'
import { BriefcaseIcon } from './Icons'

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-16">
      <div className="mx-auto max-w-4xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Career
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Work Experience
          </h2>
          <p className="mt-4 text-base text-slate-400">
            A timeline of the teams, products and problems I have worked on.
          </p>
        </div>

        <ol className="relative mt-16 space-y-10 border-l border-white/10 pl-8 sm:pl-10">
          {experience.map((job) => (
            <li key={`${job.role}-${job.company}`} className="relative">
              {/* Timeline dot */}
              <span
                className="absolute -left-[2.85rem] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/40 bg-slate-950 text-cyan-300 sm:-left-[3.6rem]"
                aria-hidden="true"
              >
                <BriefcaseIcon className="h-4 w-4" />
              </span>

              <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20 sm:p-7">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">{job.role}</h3>
                    <p className="mt-1 text-sm font-medium text-cyan-300">
                      {job.company}
                      <span className="text-slate-500"> · {job.location}</span>
                    </p>
                  </div>
                  <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                    {job.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">{job.summary}</p>

                <ul className="mt-5 space-y-2.5">
                  {job.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
