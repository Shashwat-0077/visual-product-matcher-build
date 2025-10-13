'use client';
import React from 'react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
    const router = useRouter();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    const features = [
        { label: '01', title: 'Image upload & URLs', description: 'Upload files or paste links for quick matching.' },
        { label: '02', title: 'Similar results', description: 'See visually similar products with scores.' },
        { label: '03', title: '50+ products', description: 'Explore a starter dataset with categories.' },
        { label: '04', title: 'Mobile-ready', description: 'Clean, responsive design out of the box.' },
    ];

    return (
        <main className="min-h-screen bg-white text-black flex items-center justify-center px-6 py-16">
            <motion.div
                className="max-w-6xl w-full"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Hero Section */}
                <div className="mb-20">
                    <motion.div
                        variants={itemVariants}
                        className="mb-8"
                    >
                        <motion.div
                            className="inline-block mb-6"
                            initial={{ width: 0 }}
                            animate={{ width: 60 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <div className="h-0.5 bg-black" />
                        </motion.div>
                        <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-none mb-8">
                            Visual
                            <br />
                            Product
                            <br />
                            Matcher
                        </h1>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="max-w-xl mb-12"
                    >
                        <p className="text-xl text-black/70 leading-relaxed">
                            Upload a product image or paste an image URL to instantly discover visually similar items.
                            Browse a catalog with metadata and filter by similarity score.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <motion.button
                            className="group relative px-12 py-5 bg-black cursor-pointer text-white text-lg font-medium"
                            whileHover={{ x: 10 }}
                            transition={{ duration: 0.3 }}
                            onClick={() => router.push('/products')}
                        >
                            <span className="flex items-center gap-3">
                                Browse products
                                <span className="text-2xl">→</span>
                            </span>
                        </motion.button>
                    </motion.div>
                </div>

                {/* Features Grid */}
                <motion.div
                    className="grid md:grid-cols-2 gap-x-16 gap-y-12"
                    variants={containerVariants}
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                            className="group cursor-default"
                        >
                            <div className="flex gap-6">
                                <span className="text-sm font-bold text-black/30 group-hover:text-black transition-colors duration-300 mt-1">
                                    {feature.label}
                                </span>
                                <div className="flex-1">
                                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                    <p className="text-black/60 leading-relaxed">{feature.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </main>
    );
}
