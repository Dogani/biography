import { profile, skills } from '../data/profile'
import { ArrowDownIcon, MailIcon, skillIconMap } from './Icons'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-400/25 blur-3xl dark:bg-cyan-500/20"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 top-40 h-80 w-80 rounded-full bg-indigo-400/25 blur-3xl dark:bg-indigo-500/20"
        aria-hidden="true"
      />
      <div
        className="absolute -left-32 top-64 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">
        {profile.photo && (
          <div className="relative mb-8 shrink-0">
            <div
              className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-400 via-sky-400 to-indigo-500 opacity-50 blur-lg dark:opacity-40"
              aria-hidden="true"
            />
            <div className="relative rounded-full bg-gradient-to-tr from-cyan-400 via-sky-400 to-indigo-500 p-[3px] shadow-xl shadow-cyan-500/20">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="440"
                height="440"
                loading="eager"
                decoding="async"
                className="h-32 w-32 rounded-full object-cover object-center sm:h-40 sm:w-40 lg:h-44 lg:w-44"
              />
            </div>
          </div>
        )}

        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-emerald-400" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          </span>
          {profile.availability}
        </span>

        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
          {profile.title}
        </p>

        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white">
          {profile.name.split(' ').slice(0, 2).join(' ')}{' '}
          <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400">
            {profile.name.split(' ').slice(2).join(' ')}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          {profile.tagline}
        </p>

        {/* Tech pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {skills.map((skill) => {
            const Icon = skillIconMap[skill.icon]
            return (
              <span
                key={skill.name}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:shadow-none"
              >
                <Icon className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
                {skill.name}
              </span>
            )
          })}
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#experience"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
          >
            View My Experience
            <ArrowDownIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-cyan-500/60 hover:text-cyan-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-cyan-300/50 dark:hover:text-cyan-200"
          >
            <MailIcon className="h-4 w-4" />
            Get in Touch
          </a>
        </div>

        {/* Stats */}
        <dl className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-4">
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
            >
              <dt className="mt-1 text-xs text-slate-500 dark:text-slate-400">{stat.label}</dt>
              <dd className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
