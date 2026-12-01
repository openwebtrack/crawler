import type { CrawlerCategory } from './index.js';

export interface CrawlerAgent {
	readonly agent: string;
	readonly provider: 'google' | 'bing' | 'openai' | 'perplexity' | 'anthropic';
	readonly category: CrawlerCategory;
}

export const crawlerAgents: readonly CrawlerAgent[];

export function classifyCrawler(userAgent: string): CrawlerAgent | undefined;
