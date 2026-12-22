import { skills } from '../data/profile'
import { CheckIcon, skillIconMap } from './Icons'

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-16 border-y border-slate-200 bg-slate-100/70 transition-colors duration-300 dark:border-white/5 dark:bg-white/[0.02]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700 dark:text-cyan-300">
            Tech Stack
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            What I work with
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            A focused toolkit I use every day to design, build and ship software.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => {
            const Icon = skillIconMap[skill.icon]
            return (
              <article
                key={skill.name}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-none dark:hover:border-white/20"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${skill.accent}`}
                  aria-hidden="true"
                />
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${skill.accent} text-slate-950`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{skill.summary}</p>
                <ul className="mt-4 space-y-2">
                  {skill.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
