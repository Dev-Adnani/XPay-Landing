"use client";

import { ShoppingCart, Code, GraduationCap, Plane } from "lucide-react";
import { BentoGrid, BentoItem } from "@/components/blocks/bento-grid";

const industries: BentoItem[] = [
  {
    title: "Ecommerce",
    description:
      "Ecommerce companies have the most complex billing, tax and payment needs. Our solution makes it a breeze.",
    icon: <ShoppingCart className="w-4 h-4 text-blue-500" />,
    tags: ["Billing", "Tax", "Payments"],
    colSpan: 2,
  },
  {
    title: "SAAS",
    description:
      "Sell software in any country around the globe without setting up an entity! Use us to market and accept payments",
    icon: <Code className="w-4 h-4 text-purple-500" />,
    tags: ["Global", "Payments"],
  },
  {
    title: "Ed-Tech",
    description:
      "Scale to 100s of countries with the same content - don't leave revenue on the table",
    icon: <GraduationCap className="w-4 h-4 text-orange-500" />,
    tags: ["Scale", "Revenue"],
    colSpan: 2,
  },
  {
    title: "Travel",
    description:
      "Easily market your solutions to any user across the globe. Easily handle disputes and frauds through our system.",
    icon: <Plane className="w-4 h-4 text-green-500" />,
    tags: ["Global", "Disputes"],
  },
];

export function IndustriesSection() {
  return (
    <section className="w-full py-12">
      <div className="container mx-auto px-4">
        <div className="space-y-8">
          {/* Title */}
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold tracking-wide text-balance md:text-3xl lg:text-4xl xl:text-5xl">
              Serving companies in global industries
            </h1>
          </div>

          {/* Industries Grid */}
          <BentoGrid items={industries} />
        </div>
      </div>
    </section>
  );
}

