'use client';

import { motion } from 'framer-motion';

interface Role {
    id: string;
    name: string;
    icon: string;
    description: string;
    benefits: string[];
    color: string;
}

const roles: Role[] = [
    {
        id: 'CITIZEN',
        name: 'Citizen',
        icon: '🌍',
        description: 'Individual making a difference',
        benefits: ['Earn GreenScore', 'Track personal impact', 'Unlock rewards'],
        color: 'from-blue-500 to-cyan-500'
    },
    {
        id: 'CAMPUS',
        name: 'Campus / Society',
        icon: '🏢',
        description: 'Community-wide impact',
        benefits: ['Manage collective waste', 'Community leaderboards', 'Bulk rewards'],
        color: 'from-purple-500 to-pink-500'
    },
    {
        id: 'RECYCLER',
        name: 'Recycler / Vendor',
        icon: '♻️',
        description: 'Turn waste into value',
        benefits: ['Access waste streams', 'Verified credits', 'Business analytics'],
        color: 'from-green-500 to-emerald-500'
    },
    {
        id: 'MUNICIPALITY',
        name: 'Municipality',
        icon: '🏛️',
        description: 'City-scale management',
        benefits: ['Real-time monitoring', 'Policy insights', 'Impact reporting'],
        color: 'from-orange-500 to-red-500'
    }
];

interface RoleSelectorProps {
    onSelect: (role: string) => void;
}

export default function RoleSelector({ onSelect }: RoleSelectorProps) {
    return (
        <div className="max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <h2 className="text-3xl font-bold text-white mb-2">Choose Your Impact Path</h2>
                <p className="text-gray-400">Select your role to unlock personalized features</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {roles.map((role, index) => (
                    <motion.div
                        key={role.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelect(role.id)}
                        className="cursor-pointer group"
                    >
                        <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-eco-500 transition-all duration-300 h-full">
                            {/* Gradient overlay on hover */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${role.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>

                            <div className="relative z-10">
                                {/* Icon */}
                                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                    {role.icon}
                                </div>

                                {/* Name */}
                                <h3 className="text-xl font-bold text-white mb-2">{role.name}</h3>

                                {/* Description */}
                                <p className="text-sm text-gray-400 mb-4">{role.description}</p>

                                {/* Benefits */}
                                <div className="space-y-2">
                                    {role.benefits.map((benefit, idx) => (
                                        <div key={idx} className="flex items-start gap-2">
                                            <div className="w-1.5 h-1.5 bg-eco-400 rounded-full mt-1.5 flex-shrink-0"></div>
                                            <span className="text-xs text-gray-300">{benefit}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Select Button */}
                                <div className="mt-6 pt-4 border-t border-gray-700">
                                    <div className="text-eco-400 font-semibold text-sm group-hover:text-eco-300 transition-colors">
                                        Select Role →
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Info Banner */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 bg-eco-900/30 border border-eco-700/50 rounded-xl p-4 text-center"
            >
                <p className="text-sm text-gray-300">
                    💡 <span className="font-semibold">New to EcoImpact?</span> Start as a Citizen and upgrade later based on your impact!
                </p>
            </motion.div>
        </div>
    );
}
