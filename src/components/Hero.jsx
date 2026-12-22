import { profile, skills } from '../data/profile'
import { ArrowDownIcon, MailIcon, skillIconMap } from './Icons'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* Background decoration */}
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 top-40 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -left-32 top-64 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {profile.availability}
        </span>

        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          {profile.title}
        </p>

        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
          {profile.name.split(' ').slice(0, 2).join(' ')}{' '}
          <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
            {profile.name.split(' ').slice(2).join(' ')}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {profile.tagline}
        </p>

        {/* Tech pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {skills.map((skill) => {
            const Icon = skillIconMap[skill.icon]
            return (
              <span
                key={skill.name}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200"
              >
                <Icon className="h-4 w-4 text-cyan-300" />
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
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/50 hover:text-cyan-200"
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
              className="flex flex-col-reverse rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5"
            >
              <dt className="mt-1 text-xs text-slate-400">{stat.label}</dt>
              <dd className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
