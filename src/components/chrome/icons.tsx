import type { MessageKey } from "@/lib/i18n/messages";

type IconProps = { className?: string };
const S = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className ?? "h-5 w-5"}>
    {children}
  </svg>
);

export const Icons = {
  home: (p: IconProps) => <S {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></S>,
  court: (p: IconProps) => <S {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 12h18M12 4v16" /><circle cx="12" cy="12" r="2" /></S>,
  match: (p: IconProps) => <S {...p}><circle cx="7" cy="8" r="3" /><circle cx="17" cy="8" r="3" /><path d="M2 20c0-3 2.5-5 5-5s5 2 5 5M12 20c0-3 2.5-5 5-5s5 2 5 5" /></S>,
  trophy: (p: IconProps) => <S {...p}><path d="M6 4h12v4a6 6 0 0 1-12 0V4Z" /><path d="M6 6H3v1a3 3 0 0 0 3 3M18 6h3v1a3 3 0 0 1-3 3M9 18h6M10 18l.5-4h3l.5 4M8 21h8" /></S>,
  chart: (p: IconProps) => <S {...p}><path d="M4 20V4M4 20h16" /><rect x="7" y="11" width="3" height="6" /><rect x="12" y="7" width="3" height="10" /><rect x="17" y="13" width="3" height="4" /></S>,
  chat: (p: IconProps) => <S {...p}><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12Z" /></S>,
  user: (p: IconProps) => <S {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" /></S>,
  bell: (p: IconProps) => <S {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" /></S>,
  gift: (p: IconProps) => <S {...p}><rect x="3" y="9" width="18" height="12" rx="1" /><path d="M3 13h18M12 9v12M12 9S9 4 6.5 5.5 9 9 12 9s5.5-2 3.5-3.5S12 9 12 9Z" /></S>,
  whistle: (p: IconProps) => <S {...p}><path d="M3 11a5 5 0 0 0 5 5h3l5 3v-8H8a5 5 0 0 0-5 0Z" /><circle cx="7" cy="13" r="1.4" /></S>,
  globe: (p: IconProps) => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" /></S>,
  pin: (p: IconProps) => <S {...p}><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></S>,
};

export interface NavItem {
  href: string;
  key: MessageKey;
  icon: (p: IconProps) => React.ReactElement;
}

export const navItems: NavItem[] = [
  { href: "/home", key: "nav.home", icon: Icons.home },
  { href: "/courts", key: "nav.courts", icon: Icons.court },
  { href: "/matches", key: "nav.matches", icon: Icons.match },
  { href: "/tournaments", key: "nav.tournaments", icon: Icons.trophy },
  { href: "/rankings", key: "nav.rankings", icon: Icons.chart },
  { href: "/chat", key: "nav.chat", icon: Icons.chat },
];
