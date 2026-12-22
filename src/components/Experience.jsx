import { experience } from '../data/profile'
import { BriefcaseIcon } from './Icons'

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-16">
      <div className="mx-auto max-w-4xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
            Career
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Work Experience
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            A timeline of the teams, products and problems I have worked on.
          </p>
        </div>

        <ol className="relative mt-16 space-y-10 border-l border-slate-200 pl-8 sm:pl-10 dark:border-white/10">
          {experience.map((job) => (
            <li key={`${job.role}-${job.company}`} className="relative">
              {/* Timeline dot */}
              <span
                className="absolute -left-[2.85rem] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-500/50 bg-slate-50 text-cyan-700 sm:-left-[3.6rem] dark:border-cyan-300/40 dark:bg-slate-950 dark:text-cyan-300"
                aria-hidden="true"
              >
                <BriefcaseIcon className="h-4 w-4" />
              </span>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 sm:p-7 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-white/20">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                      {job.company}
                      <span className="text-slate-500"> · {job.location}</span>
                    </p>
                  </div>
                  <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                    {job.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {job.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 dark:from-cyan-400 dark:to-indigo-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-cyan-600/25 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-800 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200"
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
