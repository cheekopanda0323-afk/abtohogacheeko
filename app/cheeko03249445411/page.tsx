"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"

interface Player {
  _id: string
  name: string
  avatar: string
  tier: string
  points: number
}

const TIERS = ["S", "A", "B", "C", "D"]

export default function AdminPanel() {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: "",
    avatar: "",
    tier: "S",
    points: "",
  })
  const [editingId, setEditingId] = useState<string | null>(null)
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetchPlayers()
  }, [])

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.avatar || !formData.points) {
      setMessage("Please fill in all fields")
      return
    }

    try {
      if (editingId) {
        const response = await fetch("/api/players", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            _id: editingId,
            ...formData,
          }),
        })

        if (response.ok) {
          setMessage("Player updated successfully!")
          setEditingId(null)
        } else {
          setMessage("Failed to update player")
        }
      } else {
        const response = await fetch("/api/players", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })

        if (response.ok) {
          setMessage("Player added successfully!")
        } else {
          setMessage("Failed to add player")
        }
      }

      setFormData({ name: "", avatar: "", tier: "S", points: "" })
      await fetchPlayers()
    } catch (error) {
      console.error("Error:", error)
      setMessage("An error occurred")
    }
  }

  const handleEdit = (player: Player) => {
    setFormData({
      name: player.name,
      avatar: player.avatar,
      tier: player.tier,
      points: String(player.points),
    })
    setEditingId(player._id)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this player?")) return

    try {
      const response = await fetch(`/api/players?id=${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setMessage("Player deleted successfully!")
        await fetchPlayers()
      } else {
        setMessage("Failed to delete player")
      }
    } catch (error) {
      console.error("Error:", error)
      setMessage("An error occurred")
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setFormData({ name: "", avatar: "", tier: "S", points: "" })
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold text-white mb-12">Admin Panel</h1>

          {message && (
            <div className="mb-6 p-4 rounded-lg bg-[#3B2F2F] border border-[#FFD700] text-[#FFD700]">{message}</div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-1">
              <div className="bg-[#3B2F2F] rounded-lg p-6 border border-[#5A4A4A]">
                <h2 className="text-2xl font-bold text-white mb-6">{editingId ? "Edit Player" : "Add New Player"}</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Player Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#2A2020] border border-[#5A4A4A] text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]"
                      placeholder="Enter player name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Avatar URL</label>
                    <input
                      type="url"
                      value={formData.avatar}
                      onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#2A2020] border border-[#5A4A4A] text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]"
                      placeholder="https://example.com/avatar.png"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Tier</label>
                    <select
                      value={formData.tier}
                      onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#2A2020] border border-[#5A4A4A] text-white focus:outline-none focus:border-[#FFD700]"
                    >
                      {TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}-Tier
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Points</label>
                    <input
                      type="number"
                      value={formData.points}
                      onChange={(e) => setFormData({ ...formData, points: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg bg-[#2A2020] border border-[#5A4A4A] text-white placeholder-gray-500 focus:outline-none focus:border-[#FFD700]"
                      placeholder="Enter points"
                    />
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 rounded-lg bg-[#FFD700] text-black font-bold hover:bg-yellow-400 transition-colors"
                    >
                      {editingId ? "Update" : "Add"} Player
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="flex-1 px-4 py-2 rounded-lg bg-[#5A4A4A] text-white font-bold hover:bg-[#6A5A5A] transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>

            {/* Players Table */}
            <div className="lg:col-span-2">
              <div className="bg-[#3B2F2F] rounded-lg p-6 border border-[#5A4A4A]">
                <h2 className="text-2xl font-bold text-white mb-6">Players</h2>

                {loading ? (
                  <p className="text-gray-400">Loading players...</p>
                ) : players.length === 0 ? (
                  <p className="text-gray-400">No players yet. Add one to get started!</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-[#5A4A4A]">
                          <th className="text-left py-3 px-4 text-gray-300 font-semibold">Name</th>
                          <th className="text-left py-3 px-4 text-gray-300 font-semibold">Tier</th>
                          <th className="text-left py-3 px-4 text-gray-300 font-semibold">Points</th>
                          <th className="text-left py-3 px-4 text-gray-300 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {players.map((player) => (
                          <tr
                            key={player._id}
                            className="border-b border-[#5A4A4A] hover:bg-[#4A3A3A] transition-colors"
                          >
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={player.avatar || "/placeholder.svg"}
                                  alt={player.name}
                                  className="w-8 h-8 rounded-full object-cover"
                                />
                                <span className="text-white">{player.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-3 py-1 rounded-full bg-[#2A2020] text-[#FFD700] font-bold text-sm">
                                {player.tier}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-gray-300">{player.points}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleEdit(player)}
                                  className="px-3 py-1 rounded bg-blue-600 text-white text-sm hover:bg-blue-700 transition-colors"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDelete(player._id)}
                                  className="px-3 py-1 rounded bg-red-600 text-white text-sm hover:bg-red-700 transition-colors"
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
