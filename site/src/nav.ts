export const groups = [
  { label: 'Getting started', items: [['', 'Overview']] },
  { label: 'Design tokens', items: [['reference', 'Token library'], ['tokens', 'Token tiers'], ['theming', 'Theming']] },
  { label: 'Quality', items: [['accessibility', 'Accessibility'], ['contrast', 'Contrast report']] },
  { label: 'Components', items: [['components', 'Overview'], ['preview', 'Live preview']] },
  { label: 'Governance', items: [['governance', 'Governance']] },
] as const;

export const groupOf = (slug: string) => groups.find((g) => g.items.some(([s]) => s === slug))?.label ?? '';
