import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { usePeriodicTable } from '@/hooks/usePeriodicTable'
import { HomePage } from '@/pages/HomePage'
import { ElementPage } from '@/pages/ElementPage'
import { TrendsPage } from '@/pages/TrendsPage'
import { ComparePage } from '@/pages/ComparePage'
import { QuizPage } from '@/pages/QuizPage'
import { EducatorPage } from '@/pages/EducatorPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import AnimatedGridBackground from '@/components/UI/AnimatedGridBackground'

const NAV_LINKS = [
  { to: '/', label: 'Table' },
  { to: '/trends', label: 'Trends' },
  { to: '/compare', label: 'Compare' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/educator', label: 'Educator' },
]

export default function App() {
  const { elements, bySymbol } = usePeriodicTable()

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900/85 to-slate-950 text-slate-100">
      <AnimatedGridBackground />
      <div className="absolute inset-0 bg-slate-950/45" />

      <div className="relative z-10">
        {/* ── Top nav ── */}
        <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3">
            <Link
              to="/"
              className="flex items-center gap-2 font-mono text-sm font-semibold tracking-widest text-cyan-300 transition hover:text-cyan-200"
            >
              <span className="text-slate-600">⬡</span>
              ElementaVerse
            </Link>

            <nav className="flex items-center gap-0.5">
              {NAV_LINKS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? 'bg-cyan-500/15 text-cyan-300'
                        : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        {/* ── Page content ── */}
        <main className="mx-auto w-full max-w-7xl px-4 py-6">
          <Routes>
            <Route path="/" element={<HomePage elements={elements} />} />
            <Route path="/element/:symbol" element={<ElementPage elements={elements} bySymbol={bySymbol} />} />
            <Route path="/trends" element={<TrendsPage elements={elements} />} />
            <Route path="/compare" element={<ComparePage elements={elements} />} />
            <Route path="/quiz" element={<QuizPage elements={elements} />} />
            <Route path="/educator" element={<EducatorPage elements={elements} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
