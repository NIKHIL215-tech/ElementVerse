export function parseElectronConfig(config: string): string[] {
  if (!config.trim()) return []
  return config
    .split(' ')
    .map((part) => part.trim())
    .filter(Boolean)
}

export function prettyElectronConfig(config: string): string {
  return parseElectronConfig(config).join(' ')
}
