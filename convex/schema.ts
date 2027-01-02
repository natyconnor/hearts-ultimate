import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  gameRooms: defineTable({
    slug: v.string(),
    status: v.union(
      v.literal("waiting"),
      v.literal("playing"),
      v.literal("finished")
    ),
    gameState: v.any(), // GameState object - using v.any() for complex nested type
    spectators: v.array(v.object({ id: v.string(), name: v.string() })),
  }).index("by_slug", ["slug"]),

  // Heartbeats, used to detect disconnected players
  playerPresence: defineTable({
    roomSlug: v.string(),
    playerId: v.string(),
    playerName: v.string(),
    lastSeen: v.number(), // timestamp
  })
    .index("by_room", ["roomSlug"])
    .index("by_player", ["playerId"]),
});
