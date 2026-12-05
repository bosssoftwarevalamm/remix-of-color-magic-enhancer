/** Limits homepage rows to existing catalog entries; it never creates listings. */
import type { LucideIcon } from "lucide-react";

export type RowDemo = {
  id: string;
  name: string;
  category: string;
  masterCategory: string;
  description: string;
  url: string;
  icon: LucideIcon | unknown;
  status: "ACTIVE" | "COMING_SOON";
  features: string[];
  frontend: string[];
  backend: string[];
  color: string;
  price: string;
  discountPrice: string;
};

export const ROW_TARGET = 6;

/** Returns at most `target` items already present in the provided catalog. */
export function buildRow<T extends RowDemo>(masterCategory: string, real: T[], target = ROW_TARGET): RowDemo[] {
  void masterCategory;
  return real.slice(0, Math.max(0, Math.floor(target)));
}