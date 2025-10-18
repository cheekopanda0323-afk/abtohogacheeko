"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { PlayerCard } from "@/components/player-card"

interface Player {
  _id: string
  name: string
  avatar: string
  tier: string
  points: number
}

const TIERS = ["S", "A", "B", "C", "D"]

export default function TierListPage() {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await fetch("/api/players")
        const data = await response.json()
        setPlayers(data)
      } catch (error) {
        console.error("Error fetching players:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPlayers()
    const interval = setInterval(fetchPlayers, 2000)
    return () => clearInterval(interval)
  }, [])

  const playersByTier = TIERS.reduce(
    (acc, tier) => {
      acc[tier] = players.filter((p) => p.tier === tier)
      return acc
    },
    {} as Record<string, Player[]>,
  )

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold text-white mb-12">Complete Tier List</h1>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-400">Loading tier list...</p>
            </div>
          ) : (
            <div className="space-y-8">
              {TIERS.map((tier) => (
                <div key={tier}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-lg bg-[#3B2F2F] border-2 border-[#FFD700] flex items-center justify-center font-bold text-2xl text-[#FFD700]">
                      {tier}
                    </div>
                    <p className="text-gray-400">
                      {playersByTier[tier].length} player{playersByTier[tier].length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {playersByTier[tier].length === 0 ? (
                      <p className="text-gray-500 col-span-full">No players in this tier</p>
                    ) : (
                      playersByTier[tier].map((player) => <PlayerCard key={player._id} {...player} />)
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
