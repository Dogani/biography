import { profile } from '../data/profile'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-slate-50 transition-colors duration-300 dark:border-white/5 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-slate-500 sm:flex-row">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <p>
          Built with{' '}
          <span className="font-medium text-slate-700 dark:text-slate-300">React</span>,{' '}
          <span className="font-medium text-slate-700 dark:text-slate-300">Vite</span> &amp;{' '}
          <span className="font-medium text-slate-700 dark:text-slate-300">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  )
}
