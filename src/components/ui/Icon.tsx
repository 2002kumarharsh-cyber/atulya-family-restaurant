/**
 * IconResolver — maps icon name strings (from data files) to lucide-react components.
 * Keeps data files free of React imports while maintaining a single source of truth for all icons.
 */

import {
  Sunrise,
  Sandwich,
  ChefHat,
  Flame,
  Circle,
  Zap,
  Layers,
  UtensilsCrossed,
  Star,
  GlassWater,
  Coffee,
  Cake,
  Heart,
  Users,
  Briefcase,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  // Menu category icons
  Sunrise,
  Sandwich,
  ChefHat,
  Flame,
  Circle,
  Zap,
  Layers,
  UtensilsCrossed,
  Star,
  GlassWater,
  Coffee,
  // Event type icons
  Cake,
  Heart,
  Users,
  Briefcase,
  Sparkles,
};

interface IconProps {
  name: string;
  className?: string;
}

export function Icon({ name, className = "w-4 h-4" }: IconProps) {
  const Component = ICON_MAP[name];
  if (!Component) return null;
  return <Component className={className} />;
}
