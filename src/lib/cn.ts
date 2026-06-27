import clsx, { type ClassValue } from "clsx";

/** Minimal class combiner. clsx is enough for our token-based utilities. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
