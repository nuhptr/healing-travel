import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges conditional class inputs and resolves conflicting Tailwind CSS utility classes
 * so UI components can compose variant and caller-supplied class lists predictably.
 */
export function mergeClassNames(...classInputs: ClassValue[]): string {
  return twMerge(clsx(classInputs));
}
