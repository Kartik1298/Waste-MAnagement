import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { role, loginMethod, wasteType, name, email, phone, password, campusId } = body;

        // Validate required fields
        if (!role || !name) {
            return NextResponse.json(
                { error: 'Role and name are required' },
                { status: 400 }
            );
        }

        // Hash password if provided
        let hashedPassword;
        if (password) {
            hashedPassword = await bcrypt.hash(password, 10);
        }

        // Create user
        const user = await prisma.user.create({
            data: {
                name,
                email,
                phone,
                campusId,
                password: hashedPassword,
                role: role as any,
                wasteType,
                greenScore: 100, // Starting score
                level: 'Eco Newbie',
                streak: 0,
            },
        });

        // Create welcome badge
        await prisma.badge.create({
            data: {
                userId: user.id,
                name: 'First Step',
                description: 'Joined the EcoImpact community',
                icon: '🌱',
            },
        });

        // Create initial recycling credit
        await prisma.recyclingCredit.create({
            data: {
                userId: user.id,
                amount: 100,
                wasteWeight: 0,
                verified: true,
            },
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
            },
            token,
        });
    } catch (error: any) {
        console.error('Registration error:', error);

        if (error.code === 'P2002') {
            return NextResponse.json(
                { error: 'User with this email/phone already exists' },
                { status: 409 }
            );
        }

        return NextResponse.json(
            { error: 'Registration failed' },
            { status: 500 }
        );
    }
}
