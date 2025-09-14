import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface MenuItem {
  id: string;
  labelAr: string;
  labelEn: string;
  icon: string;
  badge?: number;
  hasSubmenu?: boolean;
  submenu?: SubMenuItem[];
  expanded?: boolean;
}

interface SubMenuItem {
  id: string;
  labelAr: string;
  labelEn: string;
  active?: boolean;
}

interface Theme {
  id: string;
  nameAr: string;
  nameEn: string;
  colors: {
    primary: string;
    primaryDark: string;
    background: string;
    surface: string;
    border: string;
    text: string;
    textSecondary: string;
    accent: string;
  };
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  // Signals
  isExpanded = signal<boolean>(true);
  currentLanguage = signal<'ar' | 'en'>('ar');
  activeItem = signal<string>('billing');
  showUserMenu = signal<boolean>(false);
  showThemeMenu = signal<boolean>(false);
  currentTheme = signal<string>('dark');

  // Properties
  searchQuery: string = '';

  themes: Theme[] = [
    {
      id: 'dark',
      nameAr: 'داكن',
      nameEn: 'Dark',
      colors: {
        primary: '#10b981',
        primaryDark: '#065f46',
        background: '#1f2937',
        surface: '#374151',
        border: '#4b5563',
        text: '#e5e7eb',
        textSecondary: '#9ca3af',
        accent: '#10b981'
      }
    },
    {
      id: 'blue',
      nameAr: 'أزرق',
      nameEn: 'Blue',
      colors: {
        primary: '#3b82f6',
        primaryDark: '#1e40af',
        background: '#1e293b',
        surface: '#334155',
        border: '#475569',
        text: '#f1f5f9',
        textSecondary: '#94a3b8',
        accent: '#60a5fa'
      }
    },
    {
      id: 'purple',
      nameAr: 'بنفسجي',
      nameEn: 'Purple',
      colors: {
        primary: '#8b5cf6',
        primaryDark: '#6d28d9',
        background: '#2d1b69',
        surface: '#4c1d95',
        border: '#5b21b6',
        text: '#f3f4f6',
        textSecondary: '#a78bfa',
        accent: '#a855f7'
      }
    },
    {
      id: 'orange',
      nameAr: 'برتقالي',
      nameEn: 'Orange',
      colors: {
        primary: '#f59e0b',
        primaryDark: '#d97706',
        background: '#451a03',
        surface: '#7c2d12',
        border: '#9a3412',
        text: '#fef3c7',
        textSecondary: '#fbbf24',
        accent: '#fb923c'
      }
    },
    {
      id: 'rose',
      nameAr: 'وردي',
      nameEn: 'Rose',
      colors: {
        primary: '#f43f5e',
        primaryDark: '#be123c',
        background: '#4c0519',
        surface: '#7f1d1d',
        border: '#991b1b',
        text: '#fdf2f8',
        textSecondary: '#fb7185',
        accent: '#f472b6'
      }
    },
    {
      id: 'light',
      nameAr: 'فاتح',
      nameEn: 'Light',
      colors: {
        primary: '#059669',
        primaryDark: '#047857',
        background: '#ffffff',
        surface: '#f8fafc',
        border: '#e2e8f0',
        text: '#1e293b',
        textSecondary: '#64748b',
        accent: '#10b981'
      }
    }
  ];

  menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      labelAr: 'لوحة التحكم',
      labelEn: 'Dashboard',
      icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="3" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="3" width="6" height="4" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="9" width="6" height="8" rx="1" stroke="currentColor" stroke-width="1.5"/><rect x="3" y="11" width="6" height="6" rx="1" stroke="currentColor" stroke-width="1.5"/></svg>`
    },
    {
      id: 'activity',
      labelAr: 'النشاط',
      labelEn: 'Activity',
      badge: 10,
      icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M2 10h4l2-6 4 12 2-6h4" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`
    },
    {
      id: 'tasks',
      labelAr: 'مهامي',
      labelEn: 'My tasks',
      badge: 8,
      icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="m7 10 2 2 4-4" stroke="currentColor" stroke-width="1.5"/></svg>`
    },
    {
      id: 'analytics',
      labelAr: 'التحليلات',
      labelEn: 'Analytics',
      hasSubmenu: true,
      expanded: false,
      icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="11" width="2" height="6" stroke="currentColor" stroke-width="1.5"/><rect x="7" y="7" width="2" height="10" stroke="currentColor" stroke-width="1.5"/><rect x="11" y="9" width="2" height="8" stroke="currentColor" stroke-width="1.5"/><rect x="15" y="5" width="2" height="12" stroke="currentColor" stroke-width="1.5"/></svg>`,
      submenu: [
        { id: 'overview', labelAr: 'نظرة عامة', labelEn: 'Overview' },
        { id: 'reports', labelAr: 'التقارير', labelEn: 'Reports' }
      ]
    },
    {
      id: 'projects',
      labelAr: 'المشاريع',
      labelEn: 'Projects',
      hasSubmenu: true,
      expanded: false,
      icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 7v10a1 1 0 001 1h10a1 1 0 001-1V7M4 7V5a1 1 0 011-1h2M4 7h12m0 0V5a1 1 0 00-1-1h-2m0 0V3a1 1 0 00-1-1H9a1 1 0 00-1 1v1m4 0H8" stroke="currentColor" stroke-width="1.5"/></svg>`,
      submenu: [
        { id: 'all-projects', labelAr: 'جميع المشاريع', labelEn: 'All Projects' },
        { id: 'active', labelAr: 'نشطة', labelEn: 'Active' },
        { id: 'completed', labelAr: 'مكتملة', labelEn: 'Completed' }
      ]
    },
    {
      id: 'settings',
      labelAr: 'الإعدادات',
      labelEn: 'Settings',
      hasSubmenu: true,
      expanded: true,
      icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" stroke-width="1.5"/><path d="M19 10a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="1.5"/></svg>`,
      submenu: [
        { id: 'general', labelAr: 'عام', labelEn: 'General' },
        { id: 'domains', labelAr: 'النطاقات', labelEn: 'Domains' },
        { id: 'integrations', labelAr: 'التكاملات', labelEn: 'Integrations' },
        { id: 'billing', labelAr: 'الفوترة', labelEn: 'Billing', active: true },
        { id: 'payouts', labelAr: 'المدفوعات', labelEn: 'Payouts' }
      ]
    },
    {
      id: 'documentation',
      labelAr: 'الوثائق',
      labelEn: 'Documentation',
      icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 4v12a2 2 0 002 2h8a2 2 0 002-2V4m-12 0h12m-12 0a2 2 0 012-2h8a2 2 0 012 2M8 8h4M8 12h4" stroke="currentColor" stroke-width="1.5"/></svg>`
    }
  ];

  ngOnInit(): void {
    this.applyTheme();
  }

  getCurrentTheme(): Theme {
    return this.themes.find(theme => theme.id === this.currentTheme()) || this.themes[0];
  }

  getSidebarStyles(): { [key: string]: string } {
    const theme = this.getCurrentTheme();
    return {
      'background': theme.colors.background,
      'color': theme.colors.text,
      'border-right-color': theme.colors.border
    };
  }

  getLogoStyles(): { [key: string]: string } {
    const theme = this.getCurrentTheme();
    return {
      'background': `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.primaryDark})`
    };
  }

  getSearchStyles(): { [key: string]: string } {
    const theme = this.getCurrentTheme();
    return {
      'border-bottom-color': theme.colors.border
    };
  }

  getInputStyles(): { [key: string]: string } {
    const theme = this.getCurrentTheme();
    return {
      'background': theme.colors.surface,
      'border-color': theme.colors.border,
      'color': theme.colors.text
    };
  }

  getMenuLinkStyles(isActive: boolean): { [key: string]: string } {
    const theme = this.getCurrentTheme();
    if (isActive) {
      return {
        'background': `linear-gradient(90deg, ${theme.colors.primaryDark}, ${theme.colors.primary})`,
        'color': theme.colors.text
      };
    }
    return {
      'color': theme.colors.text
    };
  }

  getBadgeStyles(): { [key: string]: string } {
    const theme = this.getCurrentTheme();
    return {
      'background': theme.colors.surface,
      'color': theme.colors.text
    };
  }

  getSubmenuLinkStyles(isActive: boolean | undefined): { [key: string]: string } {
    const theme = this.getCurrentTheme();
    if (isActive) {
      return {
        'background': theme.colors.primaryDark,
        'color': theme.colors.text
      };
    }
    return {
      'color': theme.colors.textSecondary
    };
  }

  getThemeMenuStyles(): { [key: string]: string } {
    const theme = this.getCurrentTheme();
    return {
      'background': theme.colors.surface,
      'border-color': theme.colors.border,
      'color': theme.colors.text
    };
  }

  getThemeOptionStyles(theme: Theme): { [key: string]: string } {
    const currentTheme = this.getCurrentTheme();
    return {
      'background': this.currentTheme() === theme.id ? currentTheme.colors.surface : 'transparent',
      'color': currentTheme.colors.text,
      'border-color': this.currentTheme() === theme.id ? currentTheme.colors.primary : currentTheme.colors.border
    };
  }

  applyTheme(): void {
    const theme = this.getCurrentTheme();
    const root = document.documentElement;

    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--theme-${key}`, value);
    });
  }

  selectTheme(themeId: string): void {
    this.currentTheme.set(themeId);
    this.applyTheme();
    this.showThemeMenu.set(false);
  }

  toggleThemeMenu(): void {
    this.showThemeMenu.update(show => !show);
    if (this.showThemeMenu()) {
      this.showUserMenu.set(false);
    }
  }

  toggleSidebar(): void {
    this.isExpanded.update(expanded => !expanded);
    if (!this.isExpanded()) {
      this.showUserMenu.set(false);
      this.showThemeMenu.set(false);
    }
  }

  selectMenuItem(item: MenuItem): void {
    if (item.hasSubmenu) {
      item.expanded = !item.expanded;
    } else {
      this.activeItem.set(item.id);
    }
  }

  selectSubMenuItem(subItem: SubMenuItem): void {
    this.menuItems.forEach(item => {
      if (item.submenu) {
        item.submenu.forEach(sub => sub.active = false);
      }
    });
    subItem.active = true;
    this.activeItem.set(subItem.id);
  }

  setActiveItem(itemId: string): void {
    this.activeItem.set(itemId);
  }

  toggleUserMenu(): void {
    if (this.isExpanded()) {
      this.showUserMenu.update(show => !show);
      if (this.showUserMenu()) {
        this.showThemeMenu.set(false);
      }
    }
  }

  toggleLanguage(): void {
    this.currentLanguage.update(lang => lang === 'ar' ? 'en' : 'ar');
  }

  handleUserAction(action: string): void {
    switch (action) {
      case 'profile':
        console.log('View profile');
        break;
      case 'settings':
        console.log('Account settings');
        break;
      case 'analytics':
        console.log('Analytics');
        break;
      case 'logout':
        console.log('Logout');
        break;
    }
    this.showUserMenu.set(false);
  }
}
