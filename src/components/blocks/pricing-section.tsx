"use client";

import { PricingCard } from "@/components/blocks/pricing-card";

interface PricingSectionProps {
  onButtonClick?: () => void;
}

export function PricingSection({ onButtonClick }: PricingSectionProps) {
  const features = [
    {
      title: "Features",
      items: [
        "Access to global virtual bank accounts",
        "Access to in-built Payments Gateway links",
        "Get money directly in your INR account",
        "Access to Sales Tax Autopilot",
        "Dedicated relationship manager",
        "110+ Currencies & 150+ Countries",
        "30+ Local payment methods",
      ],
    },
  ];

  return (
    <div data-pricing>
      <PricingCard
        title="Flexible Plans for Every Business"
        description="Get access to advanced checkout solutions, billing, tax compliance, and more—customized for your needs."
        features={features}
        buttonText="Get in Touch"
        onButtonClick={onButtonClick}
      />
    </div>
  );
}

