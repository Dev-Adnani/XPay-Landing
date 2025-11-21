import React from "react";
import Image from "next/image";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";
import { handleExternalRedirect } from "@/lib/utils";

interface FooterProps {
  logo?: {
    url: string;
    src?: string;
    alt: string;
    title: string;
  };
}

const pricingLinks = [{ name: "Pricing", href: "#" }];

const policiesLinks = [
  { name: "Terms and Conditions", href: "#" },
  { name: "Privacy Policy", href: "#" },
  { name: "Shipping Policy", href: "#" },
  { name: "Cancellation and Refund Policy", href: "#" },
];

const contactLinks = [
  { name: "LinkedIn", href: "#", icon: <FaLinkedin className="size-4" /> },
  { name: "Email", href: "#", icon: <FaEnvelope className="size-4" /> },
  { name: "Talk to Founder", href: "#" },
];

export const Footer = ({
  logo = {
    url: "https://devadnani.com",
    alt: "xPay logo",
    title: "xPay",
  },
}: FooterProps) => {
  return (
    <footer className="relative w-full bg-white py-8 sm:py-12">
      <div className="container mx-auto px-4 relative z-10">
        {/* Top Section */}
        <div className="flex flex-col justify-between gap-6 sm:gap-8 lg:flex-row lg:items-start">
          {/* Left Section - Logo and Copyright */}
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image
                src="/logo-dark.png"
                alt={logo.alt}
                width={50}
                height={50}
                className="h-6 w-40 object-contain sm:h-auto"
              />
            </div>
            {/* Copyright */}
            <div className="flex flex-col gap-1">
              <p className="text-xs sm:text-sm text-gray-700">
                Copyright © 2025 Payport Inc
              </p>
              <p className="text-xs sm:text-sm text-gray-700">All rights reserved</p>
            </div>
          </div>

          {/* Right Section - Three Columns */}
          <div className="flex flex-col gap-6 sm:gap-8 md:flex-row md:gap-12 lg:gap-16 xl:gap-20">
            {/* Column 1 - Pricing */}
            <div className="flex flex-col gap-4">
              {pricingLinks.map((link, idx) => (
                <a
                  key={idx}
                  href="#"
                  onClick={handleExternalRedirect}
                  className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Column 2 - Policies */}
            <div className="flex flex-col gap-4">
              {policiesLinks.map((link, idx) => (
                <a
                  key={idx}
                  href="#"
                  onClick={handleExternalRedirect}
                  className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Column 3 - Contact */}
            <div className="flex flex-col gap-4">
              {contactLinks.map((link, idx) => (
                <a
                  key={idx}
                  href="#"
                  onClick={handleExternalRedirect}
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {link.icon && <span>{link.icon}</span>}
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section - Tagline */}
        <div className="mt-6 sm:mt-8 border-t border-gray-200 pt-4 sm:pt-6">
          <p className="text-xs sm:text-sm text-gray-700">
            Go Global, Effortlessly - Experience the Future of Selling Globally
            with xPay. © 2025. All rights reserved.
          </p>
        </div>
      </div>

      {/* Watermark Background Text */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden h-[250px] flex items-center justify-center z-0">
        <div className="text-[200px] md:text-[280px] lg:text-[320px] font-bold text-gray-100 leading-none select-none whitespace-nowrap opacity-40">
          XPAY
        </div>
      </div>
    </footer>
  );
};

