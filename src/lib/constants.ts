export const APP_CONFIG = {
  name: 'Swing Trader',
  description: 'Professional swing trading platform',
  version: '1.0.0',
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    timeout: 10000,
  },
  trading: {
    minOrderAmount: 10,
    maxOrderAmount: 100000,
    supportedCurrencies: ['USD', 'EUR', 'GBP'],
  },
} as const;

export const ROUTES = {
  home: '/',
  dashboard: '/dashboard',
  portfolio: '/portfolio',
  trades: '/trades',
  settings: '/settings',
  login: '/login',
  register: '/register',
} as const;

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
  },
  user: {
    profile: '/user/profile',
    update: '/user/update',
  },
  trading: {
    portfolio: '/trading/portfolio',
    trades: '/trading/trades',
    symbols: '/trading/symbols',
    placeOrder: '/trading/order',
  },
} as const;

// Typography constants
export const TYPOGRAPHY = {
  label: {
    color: '#2E383F',
    fontFamily: 'Inter',
    fontSize: '10px',
    fontStyle: 'normal',
    fontWeight: 600,
    lineHeight: '150%',
    textTransform: 'uppercase' as const,
    fontVariantNumeric: 'lining-nums tabular-nums' as const,
  },
  input: {
    width: '285px',
    height: '36px',
    borderRadius: '3px',
    border: '1px solid #C9C9C9',
  },
  balanceAmount: {
    fontFamily: 'Inter',
    fontWeight: 600,
    fontStyle: 'normal',
    fontSize: '40px',
    lineHeight: '100%',
    letterSpacing: '0%',
  }
} as const;

 