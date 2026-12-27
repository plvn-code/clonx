/**
 * Real customer reviews (e.g. copied from the clonx Trustpilot page with permission).
 * The reviews block on the home page stays hidden while this list is empty.
 */
export type Review = { name: string; date: string; stars: 1 | 2 | 3 | 4 | 5; title: string; text: string; url?: string };

export const REVIEWS: Review[] = [];
