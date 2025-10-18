import { getPlayersCollection } from "@/lib/mongodb"
import { ObjectId } from "mongodb"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    const collection = await getPlayersCollection()
    const players = await collection.find({}).sort({ points: -1 }).toArray()

    return NextResponse.json(players)
  } catch (error) {
    console.error("Error fetching players:", error)
    return NextResponse.json({ error: "Failed to fetch players" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, points, tier, avatar } = body

    if (!name || points === undefined || !tier || !avatar) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const collection = await getPlayersCollection()
    const result = await collection.insertOne({
      name,
      points: Number(points),
      tier,
      avatar,
      createdAt: new Date(),
    })

    return NextResponse.json({ _id: result.insertedId, name, points, tier, avatar }, { status: 201 })
  } catch (error) {
    console.error("Error creating player:", error)
    return NextResponse.json({ error: "Failed to create player" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { _id, name, points, tier, avatar } = body

    if (!_id) {
      return NextResponse.json({ error: "Missing player ID" }, { status: 400 })
    }

    const collection = await getPlayersCollection()
    const result = await collection.updateOne(
      { _id: new ObjectId(_id) },
      {
        $set: {
          name,
          points: Number(points),
          tier,
          avatar,
          updatedAt: new Date(),
        },
      },
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Player not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating player:", error)
    return NextResponse.json({ error: "Failed to update player" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Missing player ID" }, { status: 400 })
    }

    const collection = await getPlayersCollection()
    const result = await collection.deleteOne({
      _id: new ObjectId(id),
    })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Player not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting player:", error)
    return NextResponse.json({ error: "Failed to delete player" }, { status: 500 })
  }
}
