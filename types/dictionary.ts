export interface MenuItem {
  name: string;
  href: string;
}

export interface Dictionary {
  menu: MenuItem[];
  landing?: {
    title: string;
    hero?: {
      title1: string;
      title2: string;
      // Add other properties as needed
    };
    // Add other sections as needed
  };
  // Add other top-level properties as needed
}

export interface HeaderProps {
  params: Promise<{ lang: string }>;
}

export interface MobileMenuProps {
  dict: Dictionary;
}
