interface ProgressCircleProps {
  percentage: number
  label: string
  value: string
  size?: 'sm' | 'lg'
}

export function ProgressCircle({ percentage, label, value, size = 'lg' }: ProgressCircleProps) {
  const radius = size === 'lg' ? 45 : 30
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        width={size === 'lg' ? 120 : 80}
        height={size === 'lg' ? 120 : 80}
        viewBox="0 0 120 120"
        className="transform -rotate-90"
      >
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#E5E7EB"
          strokeWidth="2"
          className="opacity-50"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#F26522"
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
          strokeLinecap="round"
        />
      </svg>
      <div className="text-center">
        <p className="text-2xl font-black text-gray-900">{value}</p>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</p>
      </div>
    </div>
  )
}
