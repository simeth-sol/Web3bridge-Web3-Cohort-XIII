import { clsx, ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { isAddress } from "viem";

/**
 * Utility function to merge Tailwind + conditional classNames.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Shortens an Ethereum address (0x123...abcd).
 * @param address - The Ethereum address to shorten.
 * @param length - Number of characters to show on each side (default: 4).
 * @returns A shortened address string or an empty string if invalid.
 */
export function shortenAddress(address: string, length: number = 4): string {
  if (!isAddress(address)) return "";

  return `${address.slice(0, length + 2)}...${address.slice(
    address.length - length
  )}`;
}
