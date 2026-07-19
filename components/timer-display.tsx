interface TimerDisplayProps {
  time: string
  label?: string
  size?: 'sm' | 'lg'
}

export function TimerDisplay({ time, label, size = 'lg' }: TimerDisplayProps) {
  return (
    <div className={`flex flex-col items-center justify-center ${size === 'lg' ? 'gap-4' : 'gap-2'}`}>
      <div
        className={`bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl border border-primary/20 font-mono font-light tracking-wider ${
          size === 'lg'
            ? 'p-12 text-7xl'
            : 'p-6 text-4xl'
        } text-foreground`}
      >
        {time}
      </div>
      {label && (
        <p className="text-sm text-muted-foreground uppercase tracking-widest">{label}</p>
      )}
    </div>
  )
}
