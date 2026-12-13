import { createContext } from "react";

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ogType: string;
  ogImage: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export const SEOCollectorContext = createContext<((data: SEOData) => void) | null>(null);
