import type { HistoryData } from '../types/history'

// Ternary: Hvis både måned og dag er angivet, returneres URL'en
// med den specifikke dato. Ellers returneres URL'en for dags dato.
export function historyUrl(month?: number, day?: number): string {
  return month && day
    ? `https://history.muffinlabs.com/date/${month}/${day}`
    : 'https://history.muffinlabs.com/date'
}

export type { HistoryData }