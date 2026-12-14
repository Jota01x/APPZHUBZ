import { Site, Script, Customer, Sale } from '../types';

const KEYS = {
  SITES: 'pagevo_sites_v2',
  SCRIPTS: 'pagevo_scripts',
  CUSTOMERS: 'pagevo_customers',
  SALES: 'pagevo_sales',
  SETTINGS: 'pagevo_settings',
  USER: 'pagevo_user',
  WEBHOOKS: 'pagevo_webhooks',
  STATS: 'pagevo_stats_v4',
  SALE_PRICE: 'pagevo_sale_price',
  PASSWORD: 'pagevo_access_password',
  DASHBOARD_CONFIG: 'pagevo_dashboard_config_v1'
};

export type DashboardRange = 'hoje' | '7dias' | '30dias' | 'sempre';

export interface PeriodStats {
  structures: number;
  sold: number;
  unitPrice?: number;
  revenue?: number;
  conversionRate?: number;
  chartPoints?: number[];
}

export interface DashboardStats {
  hoje: PeriodStats;
  '7dias': PeriodStats;
  '30dias': PeriodStats;
  sempre: PeriodStats;
}

export interface DashboardConfig {
  title: string;
  subtitle: string;
  kpi1Label: string;
  kpi1Caption: string;
  kpi2Label: string;
  kpi2Caption: string;
  kpi3Label: string;
  kpi3Caption: string;
  chartTitle: string;
  chartSubtitle: string;
  showShortcutCard: boolean;
  shortcutTitle: string;
  shortcutSubtitle: string;
}

export const DEFAULT_DASHBOARD_CONFIG: DashboardConfig = {
  title: 'Resumo',
  subtitle: 'Acompanhe seus sites criados e vendas realizadas.',
  kpi1Label: 'Faturamento',
  kpi1Caption: 'Total em vendas no período',
  kpi2Label: 'Sites criados',
  kpi2Caption: 'Projetos prontos para enviar',
  kpi3Label: 'Vendas fechadas',
  kpi3Caption: 'Taxa de fechamento',
  chartTitle: 'Evolução do faturamento',
  chartSubtitle: 'Valores registrados em reais (R$) no período selecionado',
  showShortcutCard: true,
  shortcutTitle: 'Modelos de abordagem para WhatsApp',
  shortcutSubtitle: 'Scripts objetivos e prontos para copiar e enviar aos seus clientes.'
};

export const DEFAULT_STATS: DashboardStats = {
  hoje: { structures: 0, sold: 0 },
  '7dias': { structures: 0, sold: 0 },
  '30dias': { structures: 0, sold: 0 },
  sempre: { structures: 0, sold: 0 }
};

export const getPeriodLabelsAndWeights = (range: DashboardRange): { labels: string[]; weights: number[] } => {
  const formatShortDate = (daysAgo: number) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  };

  switch (range) {
    case 'hoje':
      return {
        labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '23:59'],
        weights: [0.02, 0.01, 0.03, 0.14, 0.19, 0.23, 0.21, 0.12, 0.05]
      };
    case '7dias': {
      const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
      return {
        labels: Array.from({ length: 7 }, (_, i) => {
          const daysAgo = 6 - i;
          const d = new Date();
          d.setDate(d.getDate() - daysAgo);
          return daysAgo === 0 ? 'Hoje' : `${weekDays[d.getDay()]} ${formatShortDate(daysAgo)}`;
        }),
        weights: [0.10, 0.14, 0.18, 0.13, 0.19, 0.16, 0.10]
      };
    }
    case '30dias':
      return {
        labels: [27, 23, 19, 15, 11, 7, 3, 0].map((daysAgo) =>
          daysAgo === 0 ? 'Hoje' : formatShortDate(daysAgo)
        ),
        weights: [0.07, 0.11, 0.09, 0.15, 0.13, 0.17, 0.14, 0.14]
      };
    case 'sempre':
      return {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        weights: [0.04, 0.05, 0.07, 0.06, 0.09, 0.08, 0.11, 0.10, 0.12, 0.11, 0.09, 0.08]
      };
  }
};

export const distributeRevenue = (totalRevenue: number, weights: number[]): number[] => {
  if (totalRevenue <= 0) return weights.map(() => 0);
  const weightSum = weights.reduce((acc, w) => acc + w, 0);
  const values = weights.map((w) => Math.round(((totalRevenue * w) / weightSum) * 100) / 100);
  const sum = values.reduce((acc, v) => acc + v, 0);
  const diff = Math.round((totalRevenue - sum) * 100) / 100;
  if (values.length > 0) {
    values[values.length - 1] = Math.max(0, Math.round((values[values.length - 1] + diff) * 100) / 100);
  }
  return values;
};

export const distributeSalesAndRevenue = (
  totalRevenue: number,
  soldCount: number,
  weights: number[]
): { sales: number; value: number }[] => {
  if (weights.length === 0) return [];

  const cleanSales = Math.max(0, Math.floor(soldCount || 0));
  const cleanRevenue = Math.max(0, Number(totalRevenue) || 0);

  if (cleanSales === 0 && cleanRevenue === 0) {
    return weights.map(() => ({ sales: 0, value: 0 }));
  }

  if (cleanSales === 0 && cleanRevenue > 0) {
    let bestIdx = 0;
    for (let i = 1; i < weights.length; i++) {
      if (weights[i] >= weights[bestIdx]) bestIdx = i;
    }
    return weights.map((_, idx) => ({
      sales: 0,
      value: idx === bestIdx ? Math.round(cleanRevenue * 100) / 100 : 0
    }));
  }

  const weightSum = weights.reduce((acc, w) => acc + w, 0) || 1;
  const exact = weights.map((w) => (cleanSales * w) / weightSum);
  const counts = exact.map((v) => Math.floor(v));
  const remaining = cleanSales - counts.reduce((acc, c) => acc + c, 0);

  const rankedIndices = weights
    .map((w, idx) => ({
      idx,
      frac: exact[idx] - counts[idx],
      weight: w
    }))
    .sort((a, b) => {
      if (Math.abs(b.frac - a.frac) > 1e-9) return b.frac - a.frac;
      if (Math.abs(b.weight - a.weight) > 1e-9) return b.weight - a.weight;
      return b.idx - a.idx;
    });

  for (let i = 0; i < remaining; i++) {
    counts[rankedIndices[i % rankedIndices.length].idx] += 1;
  }

  const values = counts.map((count) =>
    count === 0 || cleanRevenue <= 0
      ? 0
      : Math.round(((cleanRevenue * count) / cleanSales) * 100) / 100
  );

  if (cleanRevenue > 0) {
    const sum = values.reduce((acc, v) => acc + v, 0);
    const diff = Math.round((cleanRevenue - sum) * 100) / 100;
    const lastActiveIdx = counts.reduce((last, count, idx) => (count > 0 ? idx : last), -1);
    if (lastActiveIdx >= 0) {
      values[lastActiveIdx] = Math.max(0, Math.round((values[lastActiveIdx] + diff) * 100) / 100);
    }
  }

  return counts.map((sales, idx) => ({
    sales,
    value: values[idx]
  }));
};

const SEED_SITES: Site[] = [
  {
    id: 'site-1',
    name: 'Pizzaria Don Giovanni',
    niche: 'Pizzaria',
    city: 'São Paulo',
    state: 'SP',
    phone: '(11) 98765-4321',
    address: 'Rua Augusta, 1420 - Consolação',
    offerPrice: '500,00',
    status: 'sold',
    style: 'futuristic',
    model: 'landing_page',
    primaryColor: '#ef4444',
    secondaryColor: '#10b981',
    extras: ['menu', 'testimonials', 'contact'],
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'site-2',
    name: 'Clínica OdontoPrime',
    niche: 'Consultório Odontológico',
    city: 'Curitiba',
    state: 'PR',
    phone: '(41) 99123-5566',
    address: 'Av. Batel, 890 - Batel',
    offerPrice: '750,00',
    status: 'prospecting',
    style: 'corporate',
    model: 'institutional',
    primaryColor: '#ef4444',
    secondaryColor: '#ef4444',
    extras: ['faq', 'testimonials', 'contact'],
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  },
  {
    id: 'site-3',
    name: 'Estúdio de Treinamento IronGym',
    niche: 'Academia',
    city: 'Belo Horizonte',
    state: 'MG',
    phone: '(31) 98844-1122',
    address: 'Rua da Bahia, 320 - Centro',
    offerPrice: '600,00',
    status: 'active',
    style: 'maximalist',
    model: 'landing_page',
    primaryColor: '#ef4444',
    secondaryColor: '#f59e0b',
    extras: ['gallery', 'testimonials'],
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  }
];

export const storage = {
  getPassword: (): string => {
    return '4080';
  },
  savePassword: () => {
    // Senha fixa permanentemente em 4080
  },

  getDashboardConfig: (): DashboardConfig => {
    const saved = localStorage.getItem(KEYS.DASHBOARD_CONFIG);
    if (!saved) return DEFAULT_DASHBOARD_CONFIG;
    try {
      return { ...DEFAULT_DASHBOARD_CONFIG, ...JSON.parse(saved) };
    } catch {
      return DEFAULT_DASHBOARD_CONFIG;
    }
  },
  saveDashboardConfig: (config: DashboardConfig) => {
    localStorage.setItem(KEYS.DASHBOARD_CONFIG, JSON.stringify(config));
    window.dispatchEvent(new Event('dashboard-refresh'));
  },
  resetDashboardConfig: () => {
    localStorage.removeItem(KEYS.DASHBOARD_CONFIG);
    window.dispatchEvent(new Event('dashboard-refresh'));
  },

  getStats: (): DashboardStats => {
    if (typeof window !== 'undefined' && localStorage.getItem('pagevo_zeroed_v1') !== 'true') {
      localStorage.setItem('pagevo_zeroed_v1', 'true');
      localStorage.setItem(KEYS.STATS, JSON.stringify(DEFAULT_STATS));
      return DEFAULT_STATS;
    }
    const stats = localStorage.getItem(KEYS.STATS);
    if (!stats) {
      localStorage.setItem(KEYS.STATS, JSON.stringify(DEFAULT_STATS));
      return DEFAULT_STATS;
    }
    try {
      return JSON.parse(stats);
    } catch {
      return DEFAULT_STATS;
    }
  },
  resetStats: () => {
    localStorage.setItem(KEYS.STATS, JSON.stringify(DEFAULT_STATS));
    window.dispatchEvent(new Event('dashboard-refresh'));
  },
  saveStats: (stats: DashboardStats) => {
    localStorage.setItem(KEYS.STATS, JSON.stringify(stats));
    window.dispatchEvent(new Event('dashboard-refresh'));
  },
  getSalePrice: (): number => {
    const price = localStorage.getItem(KEYS.SALE_PRICE);
    return price ? parseFloat(price) : 500.00;
  },
  saveSalePrice: (price: number) => {
    localStorage.setItem(KEYS.SALE_PRICE, price.toString());
  },
  incrementStructures: () => {
    const stats = storage.getStats();
    stats.hoje.structures += 1;
    stats['7dias'].structures += 1;
    stats['30dias'].structures += 1;
    stats.sempre.structures += 1;
    storage.saveStats(stats);
  },
  incrementSales: () => {
    const stats = storage.getStats();
    const salePrice = storage.getSalePrice();
    (['hoje', '7dias', '30dias', 'sempre'] as DashboardRange[]).forEach((range) => {
      stats[range].sold += 1;
      const unit = stats[range].unitPrice;
      if (typeof unit === 'number' && unit > 0) {
        stats[range].revenue = Math.round(stats[range].sold * unit * 100) / 100;
      } else if (typeof stats[range].revenue === 'number') {
        stats[range].revenue = (stats[range].revenue || 0) + salePrice;
      }
    });
    storage.saveStats(stats);
  },
  getSites: (): Site[] => {
    const data = localStorage.getItem(KEYS.SITES);
    if (!data) {
      localStorage.setItem(KEYS.SITES, JSON.stringify(SEED_SITES));
      return SEED_SITES;
    }
    return JSON.parse(data);
  },
  saveSite: (site: Omit<Site, 'id' | 'createdAt'>) => {
    const sites = storage.getSites();
    const newSite: Site = {
      ...site,
      id: 'site-' + Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(KEYS.SITES, JSON.stringify([newSite, ...sites]));
    storage.incrementStructures();
    return newSite;
  },
  updateSiteStatus: (id: string, status: 'active' | 'prospecting' | 'sold') => {
    const sites = storage.getSites();
    const updated = sites.map(s => {
      if (s.id === id) {
        if (s.status !== 'sold' && status === 'sold') {
          storage.incrementSales();
        }
        return { ...s, status };
      }
      return s;
    });
    localStorage.setItem(KEYS.SITES, JSON.stringify(updated));
    return updated;
  },
  deleteSite: (id: string) => {
    const sites = storage.getSites();
    const filtered = sites.filter(s => s.id !== id);
    localStorage.setItem(KEYS.SITES, JSON.stringify(filtered));
    return filtered;
  },

  getScripts: (): Script[] => JSON.parse(localStorage.getItem(KEYS.SCRIPTS) || '[]'),
  saveScript: (script: Omit<Script, 'id' | 'createdAt'>) => {
    const scripts = storage.getScripts();
    const newScript = { ...script, id: Math.random().toString(36).substring(2, 11), createdAt: new Date().toISOString() };
    localStorage.setItem(KEYS.SCRIPTS, JSON.stringify([...scripts, newScript]));
    return newScript;
  },

  getCustomers: (): Customer[] => JSON.parse(localStorage.getItem(KEYS.CUSTOMERS) || '[]'),
  saveCustomer: (customer: Omit<Customer, 'id' | 'createdAt'>) => {
    const customers = storage.getCustomers();
    const newCustomer = { ...customer, id: Math.random().toString(36).substring(2, 11), createdAt: new Date().toISOString() };
    localStorage.setItem(KEYS.CUSTOMERS, JSON.stringify([...customers, newCustomer]));
    return newCustomer;
  },

  getSales: (): Sale[] => JSON.parse(localStorage.getItem(KEYS.SALES) || '[]'),
  saveSale: (sale: Omit<Sale, 'id' | 'createdAt'>) => {
    const sales = storage.getSales();
    const newSale = { ...sale, id: Math.random().toString(36).substring(2, 11), createdAt: new Date().toISOString() };
    localStorage.setItem(KEYS.SALES, JSON.stringify([...sales, newSale]));
    return newSale;
  },

  getUser: () => JSON.parse(localStorage.getItem(KEYS.USER) || 'null'),
  setUser: (user: any) => localStorage.setItem(KEYS.USER, JSON.stringify(user)),
  logout: () => localStorage.removeItem(KEYS.USER),

  getWebhooks: (): any[] => JSON.parse(localStorage.getItem(KEYS.WEBHOOKS) || '[]'),
  saveWebhook: (webhook: any) => {
    const webhooks = storage.getWebhooks();
    const newWebhook = { ...webhook, id: Math.random().toString(36).substring(2, 11), createdAt: new Date().toISOString() };
    localStorage.setItem(KEYS.WEBHOOKS, JSON.stringify([...webhooks, newWebhook]));
    return newWebhook;
  },
  removeWebhook: (id: string) => {
    const webhooks = storage.getWebhooks();
    localStorage.setItem(KEYS.WEBHOOKS, JSON.stringify(webhooks.filter((w: any) => w.id !== id)));
  },

  clearAll: () => {
    Object.values(KEYS).forEach(key => {
      if (key !== KEYS.USER) {
        localStorage.removeItem(key);
      }
    });
    window.location.reload();
  }
};
