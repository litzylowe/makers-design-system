import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// The docs folder at the repository root is the single source for the prose pages.
const docs = defineCollection({ loader: glob({ pattern: '*.md', base: '../docs' }) });
export const collections = { docs };
