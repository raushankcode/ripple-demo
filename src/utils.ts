// utils.ts — General utility functions
// This file is SAFE to edit. Low risk.

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
  // Added in clean merge test
}

export function capitalize(str: string): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
