import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  tone?: 'primary' | 'muted' | 'danger'
  size?: 'sm' | 'md'
}

export function Button({ children, tone = 'primary', size = 'md', className = '', ...props }: ButtonProps) {
  const toneClass =
    tone === 'primary'
      ? 'border border-cyan-500/40 bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25 hover:border-cyan-400/60'
      : tone === 'danger'
        ? 'border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20'
        : 'border border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-600 hover:text-white'

  const sizeClass = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-2 text-sm'

  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg font-medium transition ${toneClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
