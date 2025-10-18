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

export default function Home() {
  const [topPlayers, setTopPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await fetch("/api/players")
        const players = await response.json()
        setTopPlayers(players.slice(0, 5))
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

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-4">Minecraft Tier List</h1>
            <p className="text-xl text-gray-400">Rank the best Minecraft players</p>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#FFD700] mb-8">Top 5 Players</h2>
            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-400">Loading players...</p>
              </div>
            ) : topPlayers.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400">No players yet. Visit the admin panel to add some!</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {topPlayers.map((player, index) => (
                  <div key={player._id} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#FFD700] flex items-center justify-center font-bold text-black text-lg">
                      #{index + 1}
                    </div>
                    <div className="flex-1">
                      <PlayerCard {...player} size="lg" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
