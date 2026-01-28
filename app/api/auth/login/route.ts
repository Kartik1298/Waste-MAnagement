import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, phone, password, campusId, greenScoreLogin } = body;

        let user;

        // GreenScore-based login (passwordless for high-score users)
        if (greenScoreLogin) {
            user = await prisma.user.findFirst({
                where: {
                    OR: [
                        { email: greenScoreLogin },
                        { phone: greenScoreLogin },
                    ],
                    greenScore: {
                        gte: 500, // Minimum score for passwordless login
                    },
                },
            });

            if (!user) {
                return NextResponse.json(
                    { error: 'GreenScore login requires a score of 500+' },
                    { status: 401 }
                );
            }
        }
        // Campus ID login
        else if (campusId) {
            user = await prisma.user.findUnique({
                where: { campusId },
            });

            if (!user) {
                return NextResponse.json(
                    { error: 'Invalid campus ID' },
                    { status: 401 }
                );
            }
        }
        // Email/Phone + Password login
        else {
            user = await prisma.user.findFirst({
                where: {
                    OR: [
                        { email },
                        { phone },
                    ],
                },
            });

            if (!user || !user.password) {
                return NextResponse.json(
                    { error: 'Invalid credentials' },
                    { status: 401 }
                );
            }

            const validPassword = await bcrypt.compare(password, user.password);
            if (!validPassword) {
                return NextResponse.json(
                    { error: 'Invalid credentials' },
                    { status: 401 }
                );
            }
        }

        // Update last active
        await prisma.user.update({
            where: { id: user.id },
            data: { lastActive: new Date() },
        });

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, role: user.role },
            process.env.JWT_SECRET || 'dev-secret',
            { expiresIn: '7d' }
        );

        // Create session
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        await prisma.session.create({
            data: {
                userId: user.id,
                token,
                expiresAt,
            },
        });

        return NextResponse.json({
            success: true,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                greenScore: user.greenScore,
                level: user.level,
                streak: user.streak,
            },
            token,
        });
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: 'Login failed' },
            { status: 500 }
        );
    }
}
