import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import jwt from 'jsonwebtoken';

export async function GET(request: NextRequest) {
    try {
        // Get token from Authorization header
        const authHeader = request.headers.get('authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const token = authHeader.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET || 'dev-secret'
        ) as { userId: string };

        // Get user with related data
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
            include: {
                badges: {
                    orderBy: { earnedAt: 'desc' },
                    take: 10,
                },
                wasteBehavior: {
                    orderBy: { timestamp: 'desc' },
                    take: 5,
                },
            },
        });

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        // Calculate total waste diverted
        const totalWasteDiverted = await prisma.wasteBehavior.aggregate({
            where: {
                userId: user.id,
                diverted: true,
            },
            _sum: {
                weight: true,
            },
        });

        // Calculate level progress (simplified)
        const levels = [
            { name: 'Eco Newbie', min: 0 },
            { name: 'Green Starter', min: 500 },
            { name: 'Eco Warrior', min: 2000 },
            { name: 'Green Champion', min: 5000 },
            { name: 'Planet Protector', min: 10000 },
        ];

        const currentLevelIndex = levels.findIndex(l => l.name === user.level);
        const currentLevel = levels[currentLevelIndex];
        const nextLevel = levels[currentLevelIndex + 1];

        let levelProgress = 100;
        if (nextLevel) {
            const range = nextLevel.min - currentLevel.min;
            const current = user.greenScore - currentLevel.min;
            levelProgress = Math.min(100, Math.round((current / range) * 100));
        }

        // Format recent achievements from waste behavior
        const recentAchievements = user.wasteBehavior.map(wb => ({
            title: `${wb.wasteType} Recycled`,
            description: `Diverted ${wb.weight}kg from landfill`,
            points: wb.points,
            timestamp: wb.timestamp.toISOString(),
        }));

        return NextResponse.json({
            wasteDiverted: totalWasteDiverted._sum.weight || 0,
            level: user.level,
            levelProgress,
            streak: user.streak,
            badges: user.badges.map(b => ({
                name: b.name,
                icon: b.icon,
                earnedAt: b.earnedAt.toISOString(),
            })),
            recentAchievements,
            greenScore: user.greenScore,
        });
    } catch (error) {
        console.error('Impact data error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch impact data' },
            { status: 500 }
        );
    }
}
