interface PlayerCardProps {
  name: string
  avatar: string
  tier: string
  points: number
  size?: "sm" | "md" | "lg"
}

const tierColors: Record<string, { bg: string; accent: string; text: string }> = {
  S: { bg: "bg-yellow-900", accent: "text-yellow-300", text: "text-yellow-400" },
  A: { bg: "bg-green-900", accent: "text-green-300", text: "text-green-400" },
  B: { bg: "bg-blue-900", accent: "text-blue-300", text: "text-blue-400" },
  C: { bg: "bg-purple-900", accent: "text-purple-300", text: "text-purple-400" },
  D: { bg: "bg-red-900", accent: "text-red-300", text: "text-red-400" },
}

export function PlayerCard({ name, avatar, tier, points, size = "md" }: PlayerCardProps) {
  const colors = tierColors[tier] || tierColors.D
  const sizeClasses = {
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  }

  return (
    <div
      className={`${sizeClasses[size]} rounded-lg bg-[#3B2F2F] border border-[#5A4A4A] hover:border-[#FFD700] transition-all duration-300 hover:shadow-lg hover:shadow-yellow-900/20`}
    >
      <div className="flex items-center gap-3">
        <img
          src={avatar || "/placeholder.svg"}
          alt={name}
          className="w-12 h-12 rounded-full object-cover border-2 border-[#FFD700]"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-white truncate">{name}</h3>
          <p className="text-sm text-gray-400">{points} points</p>
        </div>
        <div className={`px-3 py-1 rounded-full font-bold text-sm ${colors.bg} ${colors.text}`}>{tier}-Tier</div>
      </div>
    </div>
  )
}
