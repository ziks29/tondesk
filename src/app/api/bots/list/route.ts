import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { requireTelegramAuth } from "@/lib/server-auth";
import { Prisma } from "@prisma/client";

export async function GET(request: Request) {
  try {
    await requireTelegramAuth();

    const { searchParams } = new URL(request.url);
    const ownerWallet = searchParams.get("wallet");

    if (!ownerWallet) {
      return NextResponse.json(
        { error: "Missing wallet address" },
        { status: 400 },
      );
    }

    const bots = await prisma.bot.findMany({
      where: { ownerWallet: ownerWallet as string },
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { interactions: true },
        },
        interactions: {
          orderBy: { createdAt: "desc" },
          take: 5,
        },
      },
    });

    // Fetch unique users for all bots belonging to this owner in a single query
    // ⚡ Bolt Optimization: Use raw SQL for COUNT(DISTINCT) to prevent Node.js memory bottlenecks
    // rather than fetching all distinct botId/chatId pairs and looping them in Node.
    const botIds = bots.map((bot) => bot.id);
    const uniqueUserCounts: Record<string, number> = {};

    if (botIds.length > 0) {
      const rawCounts = await prisma.$queryRaw<
        { botId: string; count: bigint }[]
      >`
        SELECT "botId", COUNT(DISTINCT "chatId") as count
        FROM "Interaction"
        WHERE "botId" IN (${Prisma.join(botIds)})
        GROUP BY "botId"
      `;

      for (const row of rawCounts) {
        uniqueUserCounts[row.botId] = Number(row.count);
      }
    }

    const enrichedBots = bots.map((bot) => ({
      ...bot,
      totalInteractions: bot._count.interactions,
      totalUniqueUsers: uniqueUserCounts[bot.id] || 0,
    }));

    return NextResponse.json({ ok: true, bots: enrichedBots });
  } catch (error) {
    console.error("List bots error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bots" },
      { status: 500 },
    );
  }
}
