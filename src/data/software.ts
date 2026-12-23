export type CategoryId =
  | 'all'
  | 'desktop'
  | 'portable'
  | 'utilities'
  | 'gaming'
  | 'development';

export type PageId = 'home' | 'software' | 'changelog' | 'about' | 'contact';

export interface SoftwareRelease {
  version: string;
  date: string;
  notes: string[];
}

export interface SoftwareApp {
  id: string;
  name: string;
  version: string;
  size: string;
  platform: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  packaging: 'Portable' | 'Installer' | 'Portable & Installer';
  releaseDate: string;
  summary: string;
  description: string;
  features: string[];
  featured?: boolean;
  iconKey: 'moon' | 'shield' | 'gamepad' | 'settings' | 'terminal' | 'layers' | 'harddrive' | 'zap';
  iconColor: string;
  sha256: string;
  downloadUrl?: string;
  requirements: string;
  changelog: SoftwareRelease[];
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'All Software', description: 'Published Windows applications and tools.' },
  { id: 'desktop', label: 'Desktop', description: 'Native desktop applications engineered for daily focus.' },
  { id: 'portable', label: 'Portable', description: 'Zero-install executables built to run from any drive.' },
  { id: 'utilities', label: 'Utilities', description: 'Privacy, firewall, and disk maintenance essentials.' },
  { id: 'gaming', label: 'Gaming', description: 'Low-overhead controls for cleaner frame pacing.' },
  { id: 'development', label: 'Developer', description: 'Inspectors and helpers for local development workflows.' },
];

/**
 * Add real published releases here. Intentionally empty until actual builds
 * are ready so the site never displays placeholder or fabricated software.
 */
export const SOFTWARE_CATALOG: SoftwareApp[] = [];

export const CHANGELOG_FEED = SOFTWARE_CATALOG.flatMap((app) =>
  app.changelog.map((release) => ({
    appId: app.id,
    appName: app.name,
    categoryLabel: app.categoryLabel,
    packaging: app.packaging,
    ...release,
  }))
).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export const ENGINEERING_PRINCIPLES = [
  {
    index: '01',
    title: 'Small by design',
    description:
      'Focused tools built without unnecessary runtime shells, keeping downloads compact and startup fast.',
  },
  {
    index: '02',
    title: 'Local first, private always',
    description:
      'Designed to work offline without mandatory accounts, tracking scripts, or advertising SDKs.',
  },
  {
    index: '03',
    title: 'Verifiable releases',
    description:
      'Every published build will list its exact version, release date, changelog, and SHA-256 checksum.',
  },
  {
    index: '04',
    title: 'Calm interfaces',
    description:
      'Consistent keyboard navigation, clean visual hierarchy, and zero pop-up interruptions.',
  },
];
