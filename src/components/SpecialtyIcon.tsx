import {
  Activity,
  BookOpen,
  Brain,
  Bug,
  Dna,
  Droplets,
  Flame,
  FlaskConical,
  HeartPulse,
  ShieldAlert,
  Wind,
} from 'lucide-react';
import type { SpecialtyIconName } from '../types';

interface SpecialtyIconProps {
  name: SpecialtyIconName;
  className?: string;
}

export function SpecialtyIcon({ name, className = 'w-4 h-4' }: SpecialtyIconProps) {
  switch (name) {
    case 'heart-pulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'brain':
      return <Brain className={className} aria-hidden="true" />;
    case 'wind':
      return <Wind className={className} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'bug':
      return <Bug className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'dna':
      return <Dna className={className} aria-hidden="true" />;
    case 'shield-alert':
      return <ShieldAlert className={className} aria-hidden="true" />;
    case 'flask-conical':
      return <FlaskConical className={className} aria-hidden="true" />;
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
}
