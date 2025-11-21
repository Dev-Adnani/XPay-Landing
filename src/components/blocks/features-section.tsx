"use client";

import { cn } from '@/lib/utils'
import { Receipt, Calculator, CreditCard } from 'lucide-react'

interface Feature {
    title: string;
    description: string;
    icon: React.ReactNode;
}

const features: Feature[] = [
    {
        title: "Billing Operations",
        description: "Making a sale happen involves various processes from invoicing, to generating payment links, collecting money and finally reconciliation. We do it for you end to end.",
        icon: <Receipt className="w-5 h-5 text-blue-500" />,
    },
    {
        title: "Sales Tax",
        description: "Sales Tax for software companies is complex, especially in the fragmented geographies of US and EU. We'll collect and remit sales tax on your behalf, making the process super smooth.",
        icon: <Calculator className="w-5 h-5 text-purple-500" />,
    },
    {
        title: "Checkout",
        description: "Use our in-built checkout solution to accept payments from 110+ currencies like USD and 150+ countries. We provide tools to empower you to collect cards, wallets and bank account payments.",
        icon: <CreditCard className="w-5 h-5 text-emerald-500" />,
    },
];

export function FeaturesSection() {
    return (
        <section className="w-full py-12" data-products>
            <div className="container mx-auto px-4">
                <div className="space-y-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-2xl font-bold tracking-wide text-balance md:text-3xl lg:text-4xl xl:text-5xl">
                            Powerful Features
                        </h1>
                        <p className="text-muted-foreground text-sm md:text-base">
                            Everything you need to run your business smoothly
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className={cn(
                                    "group relative p-6 rounded-xl overflow-hidden transition-all duration-300",
                                    "border border-gray-100/80 dark:border-white/10 bg-white dark:bg-black",
                                    "hover:shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:hover:shadow-[0_2px_12px_rgba(255,255,255,0.03)]",
                                    "hover:-translate-y-0.5 will-change-transform"
                                )}
                            >
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:4px_4px]" />
                                </div>

                                <div className="relative flex flex-col space-y-4">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10">
                                            {feature.icon}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 tracking-tight text-lg">
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="absolute inset-0 -z-10 rounded-xl p-px bg-gradient-to-br from-transparent via-gray-100/50 to-transparent dark:via-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

