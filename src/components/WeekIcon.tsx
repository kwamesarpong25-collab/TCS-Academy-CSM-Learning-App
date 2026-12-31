import {
  AlertTriangle,
  BarChart3,
  Bot,
  ClipboardCheck,
  Code2,
  Compass,
  Crown,
  DollarSign,
  GraduationCap,
  Handshake,
  HeartPulse,
  LifeBuoy,
  Rocket,
  TrendingUp,
  Trophy,
  Users,
  Wrench,
} from 'lucide-react';
import { IconKey } from '../types/course';

export function WeekIcon({ icon, className }: { icon: IconKey; className?: string }) {
  switch (icon) {
    case 'compass':
      return <Compass className={className} />;
    case 'rocket':
      return <Rocket className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'heart':
      return <HeartPulse className={className} />;
    case 'alert':
      return <AlertTriangle className={className} />;
    case 'trending':
      return <TrendingUp className={className} />;
    case 'handshake':
      return <Handshake className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'chart':
      return <BarChart3 className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'wrench':
      return <Wrench className={className} />;
    case 'graduation':
      return <GraduationCap className={className} />;
    case 'lifebuoy':
      return <LifeBuoy className={className} />;
    case 'clipboard':
      return <ClipboardCheck className={className} />;
    case 'dollar':
      return <DollarSign className={className} />;
    case 'bot':
      return <Bot className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
  }
}
