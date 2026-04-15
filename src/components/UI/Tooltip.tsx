import type { ReactNode } from 'react'

interface TooltipProps {
  label: string
  children: ReactNode
}

export function Tooltip({ label, children }: TooltipProps) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-slate-100 opacity-0 transition group-hover:opacity-100">
        {label}
      </span>
    </span>
  )
}
