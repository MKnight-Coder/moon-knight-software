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
  requirements: string;
  changelog: SoftwareRelease[];
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'All Software', description: 'Complete library of Windows applications and tools.' },
  { id: 'desktop', label: 'Desktop', description: 'Native desktop applications engineered for daily focus.' },
  { id: 'portable', label: 'Portable', description: 'Zero-install executables built to run from any drive.' },
  { id: 'utilities', label: 'Utilities', description: 'Privacy, firewall, and disk maintenance essentials.' },
  { id: 'gaming', label: 'Gaming', description: 'Low-overhead controls for cleaner frame pacing.' },
  { id: 'development', label: 'Developer', description: 'Inspectors and helpers for local development workflows.' },
];

// No applications are published yet.
// To add a tool: copy the template below, fill in your app's details,
// and append it to this array. Every page renders from this file.
//
// {
//   id: 'my-app',
//   name: 'My App',
//   version: 'v1.0.0',
//   size: '2.4 MB',
//   platform: 'Windows',
//   category: 'utilities',
//   categoryLabel: 'Utilities',
//   packaging: 'Portable',
//   releaseDate: 'Dec 22, 2026',
//   summary: 'One line about what it does.',
//   description: 'Longer description of the app.',
//   features: ['Fast', 'Portable'],
//   featured: true,
//   iconKey: 'moon',
//   iconColor: '#E11D48',
//   sha256: 'PASTE_SHA256_HERE',
//   requirements: 'Windows 10 / 11 (64-bit)',
//   changelog: [
//     { version: 'v1.0.0', date: 'Dec 22, 2026', notes: ['Initial release.'] },
//   ],
// },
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
      'Every application ships as a compact native binary under 7 MB. No bundled Chromium shells, no wasted disk space, and instant cold starts.',
  },
  {
    index: '02',
    title: 'Local first, private always',
    description:
      'No mandatory accounts, no silent telemetry, and no advertising SDKs. Your configuration and history never leave your workstation.',
  },
  {
    index: '03',
    title: 'Verifiable releases',
    description:
      'Every build publishes a plain-text changelog alongside its exact SHA-256 checksum so IT teams and power users can validate integrity before launch.',
  },
  {
    index: '04',
    title: 'Calm interfaces',
    description:
      'Consistent keyboard shortcuts, clean typographic hierarchy, and zero pop-up interruptions keep everyday maintenance predictable.',
  },
];
