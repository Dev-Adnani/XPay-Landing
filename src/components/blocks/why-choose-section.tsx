"use client";

import { Card, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Receipt, FileDown, Infinity, Clock, LucideIcon } from 'lucide-react'
import { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function WhyChooseSection() {
    return (
        <section className="w-full py-12">
            <div className="container mx-auto px-4">
                <div className="space-y-8">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-2xl font-bold tracking-wide text-balance md:text-3xl lg:text-4xl xl:text-5xl">
                            Why Choose xPay
                        </h1>
                        <p className="text-muted-foreground text-sm md:text-base">
                            One Platform, Endless Possibilities
                        </p>
                    </div>
                    <div className="grid gap-4 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="lg:col-span-2"
                    >
                        <FeatureCard>
                            <CardHeader className="pb-3">
                                <CardHeading
                                    icon={Receipt}
                                    title="Zero GST on our fees"
                                    description="Maximize your profits with zero GST charges, ensuring that your business keeps more of what you earn."
                                />
                            </CardHeader>
                        </FeatureCard>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <FeatureCard>
                            <CardHeader className="pb-3">
                                <CardHeading
                                    icon={FileDown}
                                    title="Instant Access to FIRC in Your Dashboard"
                                    description="Instantly download (FIRC) directly from your dashboard, ensuring seamless compliance."
                                />
                            </CardHeader>
                        </FeatureCard>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <FeatureCard>
                            <CardHeader className="pb-3">
                                <CardHeading
                                    icon={Infinity}
                                    title="No Transaction Limits on Subscriptions and One-Time Payments"
                                    description="Enjoy seamless transactions for both recurring subscriptions and one-time payments."
                                />
                            </CardHeader>
                        </FeatureCard>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="lg:col-span-2"
                    >
                        <FeatureCard>
                            <CardHeader className="pb-3">
                                <CardHeading
                                    icon={Clock}
                                    title="10-Minute Support SLA"
                                    description="Receive timely and efficient assistance with our guaranteed 10-minute response time."
                                />
                            </CardHeader>
                        </FeatureCard>
                    </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}

interface FeatureCardProps {
    children: ReactNode
    className?: string
}

const FeatureCard = ({ children, className }: FeatureCardProps) => (
    <Card className={cn('group relative rounded-none shadow-zinc-950/5 transition-all duration-300 hover:shadow-zinc-950/10 hover:-translate-y-1', className)}>
        <CardDecorator />
        {children}
    </Card>
)

const CardDecorator = () => (
    <>
        <span className="border-primary absolute -left-px -top-px block size-2 border-l-2 border-t-2"></span>
        <span className="border-primary absolute -right-px -top-px block size-2 border-r-2 border-t-2"></span>
        <span className="border-primary absolute -bottom-px -left-px block size-2 border-b-2 border-l-2"></span>
        <span className="border-primary absolute -bottom-px -right-px block size-2 border-b-2 border-r-2"></span>
    </>
)

interface CardHeadingProps {
    icon: LucideIcon
    title: string
    description: string
}

const CardHeading = ({ icon: Icon, title, description }: CardHeadingProps) => (
    <div className="p-6">
        <motion.span 
            className="text-muted-foreground flex items-center gap-2"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
        >
            <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
                <Icon className="size-4" />
            </motion.div>
            {title}
        </motion.span>
        <motion.p 
            className="mt-8 text-2xl font-semibold"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
        >
            {description}
        </motion.p>
    </div>
)


