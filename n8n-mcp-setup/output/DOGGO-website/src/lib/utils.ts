import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number | string): string {
  return new Intl.NumberFormat('en-US').format(Number(num))
}

export function truncateAddress(address: string, startLength = 6, endLength = 4): string {
  if (!address) return ''
  return `${address.substring(0, startLength)}...${address.substring(address.length - endLength)}`
}

export function formatCurrency(value: number | string, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(value))
}