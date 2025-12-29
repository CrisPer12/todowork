export const APP_CONSTANTS = {
  MAX_TASKS_PER_COLUMN: 50,
  MAX_PROJECTS: 100,
  MAX_TEAM_MEMBERS: 20,
  DEFAULT_AVATAR_COLOR: 'from-purple-500 to-pink-500',
} as const;

export const ROUTES = {
  HOME: '/',
  BOARD: '/board',
  FEATURES: '/#features',
  PRICING: '/#pricing',
} as const;

export const STORAGE_KEYS = {
  THEME: 'todo-work-theme',
  USER_PREFERENCES: 'todo-work-preferences',
} as const;
