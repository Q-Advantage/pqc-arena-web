// PORTED FROM `q-advantage/web/lib/cn.ts` — see docs/adr/0001-ported-design-kit.md.

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
