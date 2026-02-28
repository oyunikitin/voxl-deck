export function formatNumber(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return n.toLocaleString()
}

export function formatCurrency(n: number, currency: string = '$'): string {
  if (n >= 1_000_000_000) return `${currency}${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000) return `${currency}${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${currency}${(n / 1_000).toFixed(1)}K`
  return `${currency}${n.toLocaleString()}`
}

export function formatPercent(n: number, decimals: number = 1): string {
  return `${n.toFixed(decimals)}%`
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}
