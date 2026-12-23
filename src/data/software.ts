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
export const SOFTWARE_CATALOG: SoftwareApp[] = [
  {
    id: 'moonknight-optimizer',
    name: 'MoonKnight Optimizer',
    version: 'v1.0.0',
    size: '118 KB',
    platform: 'Windows',
    category: 'utilities',
    categoryLabel: 'Utilities',
    packaging: 'Portable',
    releaseDate: 'Dec 23, 2026',
    summary: 'One-click performance optimizer for Windows and Android emulators.',
    description:
      'A lightweight portable optimizer that tunes your Windows PC and two Android emulators from a single window. Pick the options you need and apply them instantly - no installation required.',
    features: ['Windows optimization', 'Emulator tuning', 'Portable single EXE'],
    featured: true,
    iconKey: 'moon',
    iconColor: '#E11D48',
    sha256: '43602bcfcbfdc8de8aae82dc3c5d9abd18f217eaba4463fc7e159499691a0ce2',
    requirements: 'Windows 10 / 11 · Android emulator optional',
    downloadUrl:
      'https://github.com/MKnight-Coder/moon-knight-software/releases/download/v1.0.0/MoonKnightOptimizer-v1.0.0-win64.zip',
    changelog: [
      {
        version: 'v1.0.0',
        date: 'Dec 23, 2026',
        notes: [
          'First public release.',
          'Optimization options for Windows and two Android emulators.',
          'Portable single EXE - no installation required.',
        ],
      },
    ],
  },
];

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
