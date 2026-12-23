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

export const SOFTWARE_CATALOG: SoftwareApp[] = [
  {
    id: 'moon-knight-tool',
    name: 'MOON KNIGHT Tool',
    version: 'v1.0.0',
    size: '1.8 MB',
    platform: 'Windows',
    category: 'desktop',
    categoryLabel: 'Desktop',
    packaging: 'Portable & Installer',
    releaseDate: 'Dec 22, 2026',
    summary: 'Flagship system diagnostics and startup workspace for Windows.',
    description:
      'Engineered with zero background daemons and sub-second launch time. Consolidates quick health checks, startup management, and portable troubleshooting into one focused interface.',
    features: ['Zero background overhead', 'Keyboard-first workflow', 'Signed portable build'],
    featured: true,
    iconKey: 'moon',
    iconColor: '#E11D48',
    sha256: '7c4e9f2a1b8d304e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e',
    requirements: 'Windows 10 / 11 (64-bit) · 12 MB RAM idle',
    changelog: [
      {
        version: 'v1.0.0',
        date: 'Dec 22, 2026',
        notes: [
          'First stable release available as both portable executable and signed installer.',
          'Introduced dark obsidian workspace with full keyboard command navigation.',
          'Added built-in SHA-256 package integrity check.',
        ],
      },
    ],
  },
  {
    id: 'secureguard',
    name: 'SecureGuard',
    version: 'v2.1.0',
    size: '4.2 MB',
    platform: 'Windows',
    category: 'utilities',
    categoryLabel: 'Utilities',
    packaging: 'Portable',
    releaseDate: 'Dec 22, 2026',
    summary: 'Direct Windows Firewall management and local privacy controls.',
    description:
      'Audit outbound connections, back up firewall rule sets prior to changes, and silence noisy background telemetry services without installing persistent agents.',
    features: ['Instant rule snapshots', 'No telemetry services', 'Offline profile export'],
    iconKey: 'shield',
    iconColor: '#60A5FA',
    sha256: 'a91f4d2c8e0b7f6e5d4c3b2a1908f7e6d5c4b3a2918273645546372819a0b1c2',
    requirements: 'Windows 10 / 11 (64-bit) · Administrator privileges for rule edits',
    changelog: [
      {
        version: 'v2.1.0',
        date: 'Dec 22, 2026',
        notes: [
          'Accelerated Windows 11 24H2 firewall rule import by 3x.',
          'Added JSON backup export for migrating profiles between workstations.',
          'Refined high-DPI scaling and contrast across filter tables.',
        ],
      },
      {
        version: 'v2.0.0',
        date: 'Nov 14, 2026',
        notes: [
          'Redesigned workspace with real-time rule filtering.',
          'Consolidated release into a single portable executable.',
        ],
      },
    ],
  },
  {
    id: 'gameboost',
    name: 'GameBoost',
    version: 'v1.3.0',
    size: '3.1 MB',
    platform: 'Windows',
    category: 'gaming',
    categoryLabel: 'Gaming',
    packaging: 'Portable',
    releaseDate: 'Dec 21, 2026',
    summary: 'Suspend non-essential tasks automatically during fullscreen sessions.',
    description:
      'Define lightweight profiles that pause updater services during play, restore power plans cleanly on exit, and keep frame-pacing logs accessible without intrusive overlays.',
    features: ['Auto-restore power plans', 'Per-title profiles', 'Under 8 MB standby RAM'],
    iconKey: 'gamepad',
    iconColor: '#A78BFA',
    sha256: '3f5e7d9c1b3a5f7e9d1c3b5a7f9e1d3c5b7a9f1e3d5c7b9a1f3e5d7c9b1a3f5e',
    requirements: 'Windows 10 / 11 (64-bit) · Compatible with all major launchers',
    changelog: [
      {
        version: 'v1.3.0',
        date: 'Dec 21, 2026',
        notes: [
          'Added detection for borderless fullscreen titles.',
          'Lowered idle memory usage below 8 MB.',
          'Added configurable hotkey to pause active rules.',
        ],
      },
    ],
  },
  {
    id: 'systemcare',
    name: 'SystemCare',
    version: 'v3.0.0',
    size: '6.4 MB',
    platform: 'Windows',
    category: 'utilities',
    categoryLabel: 'Utilities',
    packaging: 'Installer',
    releaseDate: 'Dec 20, 2026',
    summary: 'Disk usage inspection, cache cleanup, and startup impact review.',
    description:
      'Pinpoint large directories on NVMe and SATA drives in seconds, preview stale installer caches prior to removal, and audit startup items with clear plain-language notes.',
    features: ['Multi-threaded disk scan', 'Dry-run cleanup preview', 'Startup impact audit'],
    iconKey: 'settings',
    iconColor: '#E4E4E7',
    sha256: '9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b',
    requirements: 'Windows 10 / 11 (64-bit) · 25 MB free disk space',
    changelog: [
      {
        version: 'v3.0.0',
        date: 'Dec 20, 2026',
        notes: [
          'Rebuilt NTFS scanner engine for near-instant 1 TB drive indexing.',
          'Introduced full preview listing before any file deletion.',
          'Added quarterly maintenance checklist.',
        ],
      },
    ],
  },
  {
    id: 'portenv',
    name: 'PortEnv',
    version: 'v1.6.2',
    size: '2.4 MB',
    platform: 'Windows',
    category: 'development',
    categoryLabel: 'Developer',
    packaging: 'Portable',
    releaseDate: 'Dec 18, 2026',
    summary: 'Inspect listening localhost ports and stop stuck dev processes.',
    description:
      'Skip repetitive netstat lookups. PortEnv maps every active local port directly to its owning command line and lets you terminate hung servers cleanly in one action.',
    features: ['Live port range filter', 'Full process command line', 'Bundled CLI utility'],
    iconKey: 'terminal',
    iconColor: '#34D399',
    sha256: '5d4c3b2a1908f7e6d5c4b3a2918273645546372819a0b1c2d3e4f5a6b7c8d9e0',
    requirements: 'Windows 10 / 11 (64-bit) · Standalone binary',
    changelog: [
      {
        version: 'v1.6.2',
        date: 'Dec 18, 2026',
        notes: [
          'Added quick range filtering such as 3000-3999 and 8000-8099.',
          'Improved process labels for Node.js, Go, and Python runtimes.',
        ],
      },
    ],
  },
  {
    id: 'quickclip',
    name: 'QuickClip',
    version: 'v1.2.0',
    size: '2.1 MB',
    platform: 'Windows',
    category: 'portable',
    categoryLabel: 'Portable',
    packaging: 'Portable',
    releaseDate: 'Dec 15, 2026',
    summary: 'Encrypted offline clipboard history and plain-text snippet launcher.',
    description:
      'Store your last 100 copied entries locally with instant fuzzy lookup and automatic exclusion for password managers. Zero cloud sync, zero account required.',
    features: ['Local-only history', 'Pinned text snippets', 'Plain-text paste shortcut'],
    iconKey: 'layers',
    iconColor: '#FBBF24',
    sha256: '1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708192a3b4c5d6e7f809',
    requirements: 'Windows 10 / 11 (64-bit)',
    changelog: [
      {
        version: 'v1.2.0',
        date: 'Dec 15, 2026',
        notes: [
          'Added automatic sensitive-app exclusion rules.',
          'Added unformatted paste shortcut for code editors and docs.',
        ],
      },
    ],
  },
  {
    id: 'drivepulse',
    name: 'DrivePulse',
    version: 'v1.4.1',
    size: '3.6 MB',
    platform: 'Windows',
    category: 'desktop',
    categoryLabel: 'Desktop',
    packaging: 'Portable & Installer',
    releaseDate: 'Dec 12, 2026',
    summary: 'NVMe and SATA drive health monitor with exportable SMART logs.',
    description:
      'Track wear leveling, power-on hours, and thermal headroom across all attached storage devices with clear threshold summaries and CSV reporting.',
    features: ['NVMe & SATA diagnostics', 'CSV report export', 'Thermal warning alerts'],
    iconKey: 'harddrive',
    iconColor: '#38BDF8',
    sha256: 'b1c2d3e4f5a69788796a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e',
    requirements: 'Windows 10 / 11 (64-bit) · Administrator rights for SMART queries',
    changelog: [
      {
        version: 'v1.4.1',
        date: 'Dec 12, 2026',
        notes: [
          'Added PCIe Gen5 NVMe controller metadata detection.',
          'Refined temperature trend readability on dark displays.',
        ],
      },
    ],
  },
  {
    id: 'flashkey',
    name: 'FlashKey',
    version: 'v1.1.0',
    size: '1.5 MB',
    platform: 'Windows',
    category: 'portable',
    categoryLabel: 'Portable',
    packaging: 'Portable',
    releaseDate: 'Dec 09, 2026',
    summary: 'Bootable USB creator with automatic pre-write ISO hash checks.',
    description:
      'Verify downloaded OS image checksums before writing, format removable drives reliably for UEFI systems, and monitor real throughput with honest time estimates.',
    features: ['Automatic ISO check', 'UEFI & GPT ready', 'Compact 1.5 MB build'],
    iconKey: 'zap',
    iconColor: '#FB7185',
    sha256: 'e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9',
    requirements: 'Windows 10 / 11 (64-bit) · USB 2.0 / 3.x flash drive',
    changelog: [
      {
        version: 'v1.1.0',
        date: 'Dec 09, 2026',
        notes: [
          'Added drag-and-drop SHA-256 verification matching.',
          'Improved write buffering stability for legacy USB 2.0 drives.',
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
