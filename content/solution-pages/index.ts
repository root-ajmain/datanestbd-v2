import type { SolutionPageContent } from './types';
import { salesPage } from './sales';
import { supportPage } from './support';
import { agenciesPage } from './agencies';
import { educationPage } from './education';
import { healthcarePage } from './healthcare';
import { ecommercePage } from './ecommerce';
import { overseasPage } from './overseas';

/** Every /solutions/<slug> page built from the shared template. Marketing has its own route. */
export const solutionPages: SolutionPageContent[] = [
  salesPage,
  supportPage,
  agenciesPage,
  educationPage,
  healthcarePage,
  ecommercePage,
  overseasPage,
];

export function getSolutionPage(slug: string) {
  return solutionPages.find((p) => p.slug === slug);
}
