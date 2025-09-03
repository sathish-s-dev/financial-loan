import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines class names and merges Tailwind CSS classes.
 *
 * @param {...string} classNames - Class names to combine.
 * @returns {string} - Combined class names.
 */
export function cn(...classNames) {
  return twMerge(clsx(...classNames));
}
