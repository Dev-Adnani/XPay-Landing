"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Define the props for the CtaCard component
interface CtaCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
}

const CtaCard = React.forwardRef<HTMLDivElement, CtaCardProps>(
  (
    {
      className,
      title = "Get Access Now",
      subtitle = "Sign up for xPay now",
      primaryButtonText = "Get Access",
      secondaryButtonText = "Talk to Founder",
      onPrimaryClick,
      onSecondaryClick,
      ...props
    },
    ref
  ) => {
    // Animation variants for Framer Motion
    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.2,
          delayChildren: 0.1,
        },
      },
    };

    const itemVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: {
          type: "spring" as const,
          stiffness: 100,
          damping: 12,
        },
      },
    };

    return (
      <div className="w-full py-12" data-contact>
        <div className="container mx-auto px-4">
          <div
            ref={ref}
            className={cn(
              "relative w-full overflow-hidden rounded-xl shadow-lg",
              className
            )}
            {...props}
          >
        {/* Gradient Background with Glow Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
        {/* Teal-green glow from top-left */}
        <div className="absolute -top-20 -left-20 h-40 w-40 rounded-full bg-teal-500/20 blur-3xl" />
        {/* Blue-cyan glow from bottom-right */}
        <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />

        {/* Content */}
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center gap-4 p-6 sm:gap-6 sm:p-8 md:p-12 lg:p-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Title */}
          <motion.h2
            className="text-center text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
            variants={itemVariants}
          >
            {title}
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-center text-base text-white/90 sm:text-lg md:text-xl"
            variants={itemVariants}
          >
            {subtitle}
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex w-full max-w-sm flex-col gap-3 sm:gap-4"
            variants={itemVariants}
          >
            {/* Primary Button */}
            <Button
              onClick={onPrimaryClick}
              size="lg"
              className="h-12 w-full bg-blue-600 text-white hover:bg-blue-700 text-base font-medium sm:h-14 sm:text-lg"
            >
              {primaryButtonText}
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>

            {/* Secondary Button */}
            <Button
              onClick={onSecondaryClick}
              size="lg"
              variant="outline"
              className="h-12 w-full border-gray-700 bg-transparent text-white hover:bg-gray-800/50 hover:text-white text-base font-medium sm:h-14 sm:text-lg"
            >
              {secondaryButtonText}
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
        </div>
      </div>
    );
  }
);

CtaCard.displayName = "CtaCard";

export { CtaCard };