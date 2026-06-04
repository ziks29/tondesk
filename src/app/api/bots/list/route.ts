import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';

import { prisma } from '@/lib/prisma';
import { requireTelegramAuth } from '@/lib/server-auth';

export async function GET(request: Request) {
  try {
    await requireTelegramAuth();

    const { searchParams } = new URL(request.url);
    const ownerWallet = searchParams.get('wallet');

    if (!ownerWallet) {
      return NextResponse.json({ error: 'Missing wallet address' }, { status: 400 });
    }

    const bots = await prisma.bot.findMany({
      where: { ownerWallet: ownerWallet as string },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { interactions: true },
        },
        interactions: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
    });

    // Fetch unique users for all bots belonging to this owner in a single query
    const botIds = bots.map((bot) => bot.id);

    // ⚡ Bolt Performance Optimization
    // Replaced memory-heavy prisma.interaction.groupBy with raw SQL $queryRaw using COUNT(DISTINCT)
    // Why: groupBy returns every distinct pair, costing Node.js memory and increasing deserialization latency for large bot accounts
    // Impact: Avoids massive data transfer to Node.js memory. Scales O(1) in app memory rather than O(N).
    const uniqueUserCounts: Record<string, number> = {};
    if (botIds.length > 0) {
      const uniqueUsersResult = await prisma.$queryRaw<Array<{ botId: string; count: bigint }>>`
        SELECT "botId", COUNT(DISTINCT "chatId") as count
        FROM "Interaction"
        WHERE "botId" IN (${Prisma.join(botIds)})
        GROUP BY "botId"
      `;
      for (const group of uniqueUsersResult) {
        uniqueUserCounts[group.botId] = Number(group.count);
      }
    }

    const enrichedBots = bots.map((bot) => ({
      ...bot,
      totalInteractions: bot._count.interactions,
      totalUniqueUsers: uniqueUserCounts[bot.id] || 0,
    }));

    return NextResponse.json({ ok: true, bots: enrichedBots });
  } catch (error) {
    console.error('List bots error:', error);
    return NextResponse.json({ error: 'Failed to fetch bots' }, { status: 500 });
  }
}
