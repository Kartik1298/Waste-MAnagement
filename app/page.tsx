'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import RoleSelector from '@/components/auth/RoleSelector';
import SmartLoginMethods from '@/components/auth/SmartLoginMethods';
import AIAdaptiveQuestion from '@/components/auth/AIAdaptiveQuestion';

export default function AuthPage() {
    const [step, setStep] = useState<'role' | 'login' | 'ai'>('role');
    const [selectedRole, setSelectedRole] = useState<string | null>(null);
    const [loginMethod, setLoginMethod] = useState<string | null>(null);

    const handleRoleSelect = (role: string) => {
        setSelectedRole(role);
        setStep('login');
    };

    const handleLoginMethodSelect = (method: string) => {
        setLoginMethod(method);
        setStep('ai');
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-eco-900 to-gray-900">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-eco-500 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
                    <div className="absolute top-40 right-20 w-72 h-72 bg-eco-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-eco-600 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '4s' }}></div>
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 py-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-6xl font-bold text-white mb-4">
                        Eco<span className="text-eco-400">Impact</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Transform waste into impact. Your actions create value, earn rewards, and save the planet.
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-eco-400 rounded-full animate-pulse"></div>
                            <span>Waste as Data</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-eco-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                            <span>Waste as Value</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-eco-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                            <span>Waste as Currency</span>
                        </div>
                    </div>
                </motion.div>

                {/* Progress Indicator */}
                <div className="max-w-md mx-auto mb-8">
                    <div className="flex items-center justify-between">
                        {['role', 'login', 'ai'].map((s, idx) => (
                            <div key={s} className="flex items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step === s ? 'bg-eco-500 text-white scale-110' :
                                        ['role', 'login', 'ai'].indexOf(step) > idx ? 'bg-eco-600 text-white' :
                                            'bg-gray-700 text-gray-400'
                                    }`}>
                                    {idx + 1}
                                </div>
                                {idx < 2 && (
                                    <div className={`w-20 h-1 mx-2 transition-all ${['role', 'login', 'ai'].indexOf(step) > idx ? 'bg-eco-600' : 'bg-gray-700'
                                        }`}></div>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-400">
                        <span>Choose Role</span>
                        <span>Login</span>
                        <span>Personalize</span>
                    </div>
                </div>

                {/* Step Content */}
                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {step === 'role' && <RoleSelector onSelect={handleRoleSelect} />}
                    {step === 'login' && selectedRole && (
                        <SmartLoginMethods
                            role={selectedRole}
                            onSelect={handleLoginMethodSelect}
                            onBack={() => setStep('role')}
                        />
                    )}
                    {step === 'ai' && selectedRole && loginMethod && (
                        <AIAdaptiveQuestion
                            role={selectedRole}
                            loginMethod={loginMethod}
                        />
                    )}
                </motion.div>
            </div>
        </div>
    );
}
