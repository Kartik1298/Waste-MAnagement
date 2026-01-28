'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ImpactData {
    wasteDiverted: number; // kg
    level: string;
    levelProgress: number; // 0-100
    streak: number;
    badges: Badge[];
    recentAchievements: Achievement[];
    greenScore: number;
}

interface Badge {
    name: string;
    icon: string;
    earnedAt: string;
}

interface Achievement {
    title: string;
    description: string;
    points: number;
    timestamp: string;
}

export default function ImpactScreen() {
    const [impactData, setImpactData] = useState<ImpactData>({
        wasteDiverted: 0,
        level: 'Eco Newbie',
        levelProgress: 0,
        streak: 0,
        badges: [],
        recentAchievements: [],
        greenScore: 0
    });

    useEffect(() => {
        // Fetch user impact data
        fetchImpactData();
    }, []);

    const fetchImpactData = async () => {
        try {
            const response = await fetch('/api/user/impact');
            if (response.ok) {
                const data = await response.json();
                setImpactData(data);
            }
        } catch (error) {
            console.error('Failed to fetch impact data:', error);
            // Set demo data for first-time users
            setImpactData({
                wasteDiverted: 12.5,
                level: 'Eco Newbie',
                levelProgress: 25,
                streak: 3,
                badges: [
                    { name: 'First Step', icon: '🌱', earnedAt: new Date().toISOString() }
                ],
                recentAchievements: [
                    {
                        title: 'Welcome Aboard!',
                        description: 'Joined the EcoImpact community',
                        points: 100,
                        timestamp: new Date().toISOString()
                    }
                ],
                greenScore: 100
            });
        }
    };

    const levels = [
        { name: 'Eco Newbie', min: 0, color: 'text-gray-400' },
        { name: 'Green Starter', min: 500, color: 'text-green-400' },
        { name: 'Eco Warrior', min: 2000, color: 'text-blue-400' },
        { name: 'Green Champion', min: 5000, color: 'text-purple-400' },
        { name: 'Planet Protector', min: 10000, color: 'text-yellow-400' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-eco-900 to-gray-900 p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-5xl font-bold text-white mb-4">
                        Your <span className="text-eco-400">Impact</span> Dashboard
                    </h1>
                    <p className="text-gray-400">Every action counts. Here's your environmental footprint.</p>
                </motion.div>

                {/* Main Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Waste Diverted */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className="bg-gradient-to-br from-eco-500/20 to-eco-600/20 backdrop-blur-sm rounded-2xl p-6 border border-eco-500/50"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">♻️</span>
                            <span className="text-xs text-eco-400 font-semibold">TOTAL IMPACT</span>
                        </div>
                        <div className="text-4xl font-bold text-white mb-2">
                            {impactData.wasteDiverted.toFixed(1)} <span className="text-xl text-gray-400">kg</span>
                        </div>
                        <p className="text-sm text-gray-400">Waste diverted from landfill</p>
                    </motion.div>

                    {/* GreenScore */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/50"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">⭐</span>
                            <span className="text-xs text-yellow-400 font-semibold">GREENSCORE</span>
                        </div>
                        <div className="text-4xl font-bold text-white mb-2">
                            {impactData.greenScore}
                        </div>
                        <p className="text-sm text-gray-400">Your impact rating</p>
                    </motion.div>

                    {/* Streak */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm rounded-2xl p-6 border border-orange-500/50"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-3xl">🔥</span>
                            <span className="text-xs text-orange-400 font-semibold">STREAK</span>
                        </div>
                        <div className="text-4xl font-bold text-white mb-2">
                            {impactData.streak} <span className="text-xl text-gray-400">days</span>
                        </div>
                        <p className="text-sm text-gray-400">Consecutive active days</p>
                    </motion.div>
                </div>

                {/* Level Progress */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-8"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-xl font-bold text-white">Current Level</h3>
                            <p className={`text-2xl font-bold ${levels.find(l => l.name === impactData.level)?.color}`}>
                                {impactData.level}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-400">Next Level</p>
                            <p className="text-lg font-semibold text-white">
                                {levels[levels.findIndex(l => l.name === impactData.level) + 1]?.name || 'Max Level!'}
                            </p>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative w-full h-4 bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${impactData.levelProgress}%` }}
                            transition={{ delay: 0.6, duration: 1 }}
                            className="h-full bg-gradient-to-r from-eco-500 to-eco-400 rounded-full"
                        />
                    </div>
                    <p className="text-xs text-gray-400 mt-2 text-right">{impactData.levelProgress}% to next level</p>
                </motion.div>

                {/* Badges & Achievements */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Badges */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
                    >
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <span>🏆</span> Badges Earned
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {impactData.badges.map((badge, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.6 + idx * 0.1 }}
                                    className="flex flex-col items-center p-3 bg-gray-900/50 rounded-xl border border-gray-700 hover:border-eco-500 transition-colors"
                                    title={badge.name}
                                >
                                    <span className="text-3xl mb-1">{badge.icon}</span>
                                    <span className="text-xs text-gray-400">{badge.name}</span>
                                </motion.div>
                            ))}
                            {impactData.badges.length === 0 && (
                                <p className="text-gray-500 text-sm">Start your journey to earn badges!</p>
                            )}
                        </div>
                    </motion.div>

                    {/* Recent Achievements */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
                    >
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <span>✨</span> Recent Achievements
                        </h3>
                        <div className="space-y-3">
                            {impactData.recentAchievements.map((achievement, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 + idx * 0.1 }}
                                    className="p-3 bg-gray-900/50 rounded-lg border border-gray-700"
                                >
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h4 className="font-semibold text-white text-sm">{achievement.title}</h4>
                                            <p className="text-xs text-gray-400 mt-1">{achievement.description}</p>
                                        </div>
                                        <span className="text-eco-400 font-bold text-sm">+{achievement.points}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="mt-8 text-center"
                >
                    <button className="px-8 py-4 bg-gradient-to-r from-eco-500 to-eco-600 hover:from-eco-600 hover:to-eco-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105">
                        Start Logging Waste →
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
