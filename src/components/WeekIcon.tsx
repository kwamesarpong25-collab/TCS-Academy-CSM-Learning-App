import {
  Award,
  Bot,
  BarChart3,
  Compass,
  Handshake,
  Layers,
  Mail,
  Map,
  Megaphone,
  PenTool,
  Target,
} from 'lucide-react';
import { IconKey } from '../types/course';

export function WeekIcon({ icon, className }: { icon: IconKey; className?: string }) {
  switch (icon) {
    case 'compass':
      return <Compass className={className} />;
    case 'megaphone':
      return <Megaphone className={className} />;
    case 'pen':
      return <PenTool className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'mail':
      return <Mail className={className} />;
    case 'handshake':
      return <Handshake className={className} />;
    case 'chart':
      return <BarChart3 className={className} />;
    case 'bot':
      return <Bot className={className} />;
    case 'map':
      return <Map className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'award':
      return <Award className={className} />;
  }
}
