import React from 'react';
import {
  Gamepad2,
  HardDrive,
  Layers,
  Settings,
  Shield,
  Terminal,
  Zap,
} from 'lucide-react';
import type { SoftwareApp } from '../data/software';
import { MoonLogo } from './MoonLogo';

interface AppIconProps {
  iconKey: SoftwareApp['iconKey'];
  color?: string;
  size?: number;
  className?: string;
}

export const AppIcon: React.FC<AppIconProps> = ({
  iconKey,
  color = '#E11D48',
  size = 24,
  className = '',
}) => {
  switch (iconKey) {
    case 'moon':
      return <MoonLogo size={size} withCrimsonGlow className={className} />;
    case 'shield':
      return <Shield size={size} color={color} className={className} strokeWidth={2} />;
    case 'gamepad':
      return <Gamepad2 size={size} color={color} className={className} strokeWidth={2} />;
    case 'settings':
      return <Settings size={size} color={color} className={className} strokeWidth={1.9} />;
    case 'terminal':
      return <Terminal size={size} color={color} className={className} strokeWidth={2} />;
    case 'layers':
      return <Layers size={size} color={color} className={className} strokeWidth={2} />;
    case 'harddrive':
      return <HardDrive size={size} color={color} className={className} strokeWidth={2} />;
    case 'zap':
      return <Zap size={size} color={color} className={className} strokeWidth={2} />;
    default:
      return <MoonLogo size={size} withCrimsonGlow={false} className={className} />;
  }
};
