import {
  Bandage, BedDouble, Bone, Brain, Cross, Droplet, Droplets, Flame, FlameKindling,
  FlaskConical, Flower2, GlassWater, Hand, HeartPulse, Leaf, Moon, Orbit, PersonStanding,
  Pill, Salad, ShieldAlert, Sparkles, Syringe, Thermometer, Virus, Wind, Zap,
  type LucideIcon,
} from 'lucide-react';

export const LUCIDE_ICONS: Record<string, LucideIcon> = {
  Bandage, BedDouble, Bone, Brain, Cross, Droplet, Droplets, Flame, FlameKindling,
  FlaskConical, Flower2, GlassWater, Hand, HeartPulse, Leaf, Moon, Orbit, PersonStanding,
  Pill, Salad, ShieldAlert, Sparkles, Syringe, Thermometer, Virus, Wind, Zap,
};

export function ModuleIcon({ iconKey, size = 22, className }: { iconKey: string; size?: number; className?: string }) {
  const Icon = LUCIDE_ICONS[iconKey] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.9} className={className} aria-hidden />;
}
