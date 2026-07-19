interface StatCardProps {
  label: string
  value: string | number
  icon?: React.ReactNode
  variant?: 'default' | 'accent'
}

export function StatCard({ label, value, icon, variant = 'default' }: StatCardProps) {
  return (
    <div
      className={`rounded-2xl p-6 backdrop-blur-md border transition-all duration-300 ${
        variant === 'accent'
          ? 'bg-gradient-to-br from-[#F26522]/10 to-[#F26522]/5 border-[#F26522]/25 shadow-sm'
          : 'bg-white/50 border-white/30 hover:border-[#F26522]/20 shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</p>
          <p className="text-3xl font-black text-gray-900 mt-2.5 tracking-tight">{value}</p>
        </div>
        {icon && <div className="text-[#F26522] shrink-0 opacity-80">{icon}</div>}
      </div>
    </div>
  )
}
