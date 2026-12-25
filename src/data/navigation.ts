export interface NavItem {
  label: string;
  href: string;
  route?: 'home' | 'projects';
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#top', route: 'home' },
  { label: 'Services', href: '#services', route: 'home' },
  { label: 'Recent Work', href: '#recent-work', route: 'home' },
  { label: 'Reviews', href: '#reviews', route: 'home' },
  { label: 'Areas', href: '#areas', route: 'home' },
  { label: 'Projects', href: '#/projects', route: 'projects' },
  { label: 'Contact', href: '#contact', route: 'home' },
];
