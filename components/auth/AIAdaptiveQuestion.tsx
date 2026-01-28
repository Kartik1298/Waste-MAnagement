'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

interface AIAdaptiveQuestionProps {
    role: string;
    loginMethod: string;
}

interface WasteType {
    id: string;
    name: string;
    icon: string;
    color: string;
    tips: string[];
}

const wasteTypes: WasteType[] = [
    {
        id: 'organic',
        name: 'Organic',
        icon: '🥬',
        color: 'from-green-500 to-emerald-600',
        tips: ['Compost at home', 'Separate food waste', 'Use biodegradable bags']
    },
    {
        id: 'plastic',
        name: 'Plastic',
        icon: '♻️',
        color: 'from-blue-500 to-cyan-600',
        tips: ['Rinse before recycling', 'Avoid single-use', 'Check recycling codes']
    },
    {
        id: 'ewaste',
        name: 'E-Waste',
        icon: '📱',
        color: 'from-purple-500 to-pink-600',
        tips: ['Certified recyclers only', 'Data wiping first', 'Battery separation']
    },
    {
        id: 'paper',
        name: 'Paper',
        icon: '📄',
        color: 'from-yellow-500 to-orange-600',
        tips: ['Keep dry', 'Remove staples', 'Flatten boxes']
    },
    {
        id: 'mixed',
        name: 'Mixed',
        icon: '🗑️',
        color: 'from-gray-500 to-slate-600',
        tips: ['Learn to segregate', 'Start small', 'Track progress']
    }
];

export default function AIAdaptiveQuestion({ role, loginMethod }: AIAdaptiveQuestionProps) {
    const [selectedWaste, setSelectedWaste] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    const handleSubmit = async () => {
        if (!selectedWaste) return;

        setIsSubmitting(true);

        // Create user account with personalization
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    role,
                    loginMethod,
                    wasteType: selectedWaste,
                    name: 'Demo User', // In production, collect this earlier
                    email: 'demo@example.com' // In production, from login form
                })
            });

            if (response.ok) {
                // Redirect to impact dashboard
                router.push('/dashboard');
            }
        } catch (error) {
            console.error('Registration failed:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <div className="inline-block p-4 bg-eco-900/30 rounded-full mb-4">
                    <span className="text-4xl">🤖</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">AI Personalization</h2>
                <p className="text-gray-400">Help us customize your experience</p>
            </motion.div>

            {/* AI Question */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-eco-900/40 to-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-eco-700/50 mb-8"
            >
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-eco-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">💡</span>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-2">
                            What type of waste do you mostly generate today?
                        </h3>
                        <p className="text-sm text-gray-400">
                            This helps us personalize your dashboard, provide relevant tips, and connect you with the right recycling partners.
                        </p>
                    </div>
                </div>

                {/* Waste Type Options */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {wasteTypes.map((type, index) => (
                        <motion.div
                            key={type.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + index * 0.05 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedWaste(type.id)}
                            className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${selectedWaste === type.id
                                    ? 'border-eco-500 bg-eco-900/30 shadow-lg shadow-eco-500/20'
                                    : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                                }`}
                        >
                            <div className="text-center">
                                <div className="text-4xl mb-2">{type.icon}</div>
                                <div className="font-semibold text-white text-sm">{type.name}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Personalized Tips Preview */}
            {selectedWaste && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-8"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-xl">✨</span>
                        <h4 className="font-semibold text-white">Your Personalized Tips</h4>
                    </div>
                    <div className="space-y-2">
                        {wasteTypes.find(t => t.id === selectedWaste)?.tips.map((tip, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-start gap-3 text-sm text-gray-300"
                            >
                                <div className="w-5 h-5 bg-eco-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <div className="w-2 h-2 bg-eco-400 rounded-full"></div>
                                </div>
                                <span>{tip}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: selectedWaste ? 1 : 0.5 }}
                onClick={handleSubmit}
                disabled={!selectedWaste || isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-eco-500 to-eco-600 hover:from-eco-600 hover:to-eco-700 text-white font-semibold rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Creating your impact profile...
                    </span>
                ) : (
                    'Complete Setup & View Impact →'
                )}
            </motion.button>

            {/* Privacy Note */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center text-xs text-gray-500 mt-4"
            >
                🔒 Your data is encrypted and used only to personalize your experience
            </motion.p>
        </div>
    );
}
