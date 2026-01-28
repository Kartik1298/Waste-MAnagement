'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoginMethod {
    id: string;
    name: string;
    icon: string;
    description: string;
    available: boolean;
    innovative?: boolean;
}

interface SmartLoginMethodsProps {
    role: string;
    onSelect: (method: string) => void;
    onBack: () => void;
}

export default function SmartLoginMethods({ role, onSelect, onBack }: SmartLoginMethodsProps) {
    const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        otp: '',
        campusId: '',
        greenScore: ''
    });

    const methods: LoginMethod[] = [
        {
            id: 'qr',
            name: 'QR Scan',
            icon: '📱',
            description: 'Scan QR from smart dustbin',
            available: true,
            innovative: true
        },
        {
            id: 'otp',
            name: 'Mobile OTP',
            icon: '💬',
            description: 'Quick login via SMS',
            available: true
        },
        {
            id: 'campus',
            name: 'Campus ID',
            icon: '🎓',
            description: 'Use your campus credentials',
            available: role === 'CAMPUS'
        },
        {
            id: 'greenscore',
            name: 'GreenScore Login',
            icon: '🌟',
            description: 'Unlock with your impact history',
            available: true,
            innovative: true
        },
        {
            id: 'email',
            name: 'Email',
            icon: '✉️',
            description: 'Traditional email login',
            available: true
        }
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedMethod) return;

        // Simulate login
        await new Promise(resolve => setTimeout(resolve, 1000));
        onSelect(selectedMethod);
    };

    return (
        <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <button
                onClick={onBack}
                className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
                <span>←</span> Back to role selection
            </button>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <h2 className="text-3xl font-bold text-white mb-2">Choose Your Login Method</h2>
                <p className="text-gray-400">Multiple smart ways to authenticate your impact</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {methods.filter(m => m.available).map((method, index) => (
                    <motion.div
                        key={method.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedMethod(method.id)}
                        className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${selectedMethod === method.id
                                ? 'border-eco-500 bg-eco-900/30'
                                : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                            }`}
                    >
                        <div className="flex items-start gap-3">
                            <div className="text-3xl">{method.icon}</div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h3 className="font-semibold text-white">{method.name}</h3>
                                    {method.innovative && (
                                        <span className="px-2 py-0.5 bg-eco-500/20 text-eco-400 text-xs rounded-full">
                                            Smart
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-gray-400 mt-1">{method.description}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Login Form */}
            <AnimatePresence mode="wait">
                {selectedMethod && (
                    <motion.div
                        key={selectedMethod}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {selectedMethod === 'qr' && (
                                <div className="text-center">
                                    <div className="w-64 h-64 mx-auto bg-white rounded-xl p-4 mb-4">
                                        <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                                            <span className="text-gray-500">QR Scanner Active</span>
                                        </div>
                                    </div>
                                    <p className="text-gray-400 text-sm">Point your camera at the QR code on any smart dustbin</p>
                                </div>
                            )}

                            {selectedMethod === 'otp' && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            placeholder="+91 98765 43210"
                                            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-eco-500 focus:outline-none"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">OTP</label>
                                        <input
                                            type="text"
                                            value={formData.otp}
                                            onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                                            placeholder="Enter 6-digit OTP"
                                            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-eco-500 focus:outline-none"
                                            maxLength={6}
                                        />
                                        <button type="button" className="mt-2 text-sm text-eco-400 hover:text-eco-300">
                                            Send OTP
                                        </button>
                                    </div>
                                </>
                            )}

                            {selectedMethod === 'campus' && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Campus ID</label>
                                    <input
                                        type="text"
                                        value={formData.campusId}
                                        onChange={(e) => setFormData({ ...formData, campusId: e.target.value })}
                                        placeholder="Enter your campus ID"
                                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-eco-500 focus:outline-none"
                                        required
                                    />
                                </div>
                            )}

                            {selectedMethod === 'greenscore' && (
                                <div>
                                    <div className="bg-eco-900/20 border border-eco-700/50 rounded-xl p-4 mb-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-2xl">🌟</span>
                                            <div>
                                                <h4 className="font-semibold text-white">GreenScore Login</h4>
                                                <p className="text-xs text-gray-400">Passwordless authentication based on your impact</p>
                                            </div>
                                        </div>
                                    </div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone or Email</label>
                                    <input
                                        type="text"
                                        value={formData.greenScore}
                                        onChange={(e) => setFormData({ ...formData, greenScore: e.target.value })}
                                        placeholder="Registered phone or email"
                                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-eco-500 focus:outline-none"
                                        required
                                    />
                                    <p className="mt-2 text-xs text-gray-400">
                                        ✓ GreenScore 500+ required for passwordless login
                                    </p>
                                </div>
                            )}

                            {selectedMethod === 'email' && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="your@email.com"
                                            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-eco-500 focus:outline-none"
                                            required
                                        />
                                    </div>
                                </>
                            )}

                            <button
                                type="submit"
                                className="w-full py-4 bg-gradient-to-r from-eco-500 to-eco-600 hover:from-eco-600 hover:to-eco-700 text-white font-semibold rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                            >
                                Continue →
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
