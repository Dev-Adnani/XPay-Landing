import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Central redirect function for all external links (except navbar)
 * Redirects to devadnani.com
 */
export function handleExternalRedirect(e?: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) {
  if (e) {
    e.preventDefault();
  }
  window.location.href = 'https://devadnani.com';
}
