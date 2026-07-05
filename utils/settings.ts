export interface FeatureSettings {
  fullscreenScEnabled: boolean
  ipLocationEnabled: boolean
}

interface FeatureSettingsStorage {
  getItem: (key: typeof FEATURE_SETTINGS_STORAGE_KEY, opts?: unknown) => Promise<unknown>
  setItem: (key: typeof FEATURE_SETTINGS_STORAGE_KEY, value: FeatureSettings) => Promise<unknown>
}

export const FEATURE_SETTINGS_STORAGE_KEY = 'local:featureSettings'

export const DEFAULT_FEATURE_SETTINGS: FeatureSettings = {
  fullscreenScEnabled: true,
  ipLocationEnabled: true,
}

export function normalizeFeatureSettings(value: unknown): FeatureSettings {
  if (!value || typeof value !== 'object')
    return { ...DEFAULT_FEATURE_SETTINGS }

  const partial = value as Partial<Record<keyof FeatureSettings, unknown>>

  return {
    fullscreenScEnabled: typeof partial.fullscreenScEnabled === 'boolean'
      ? partial.fullscreenScEnabled
      : DEFAULT_FEATURE_SETTINGS.fullscreenScEnabled,
    ipLocationEnabled: typeof partial.ipLocationEnabled === 'boolean'
      ? partial.ipLocationEnabled
      : DEFAULT_FEATURE_SETTINGS.ipLocationEnabled,
  }
}

function getExtensionStorage(): FeatureSettingsStorage {
  return storage as unknown as FeatureSettingsStorage
}

export async function getFeatureSettings(storageApi?: FeatureSettingsStorage): Promise<FeatureSettings> {
  const targetStorage = storageApi ?? getExtensionStorage()
  return normalizeFeatureSettings(await targetStorage.getItem(FEATURE_SETTINGS_STORAGE_KEY))
}

export async function setFeatureSettings(
  nextSettings: FeatureSettings,
  storageApi?: FeatureSettingsStorage,
): Promise<FeatureSettings> {
  const targetStorage = storageApi ?? getExtensionStorage()
  await targetStorage.setItem(FEATURE_SETTINGS_STORAGE_KEY, nextSettings)
  return nextSettings
}

export async function setFeatureSetting<K extends keyof FeatureSettings>(
  key: K,
  value: FeatureSettings[K],
  storageApi?: FeatureSettingsStorage,
): Promise<FeatureSettings> {
  const targetStorage = storageApi ?? getExtensionStorage()
  const nextSettings = {
    ...await getFeatureSettings(targetStorage),
    [key]: value,
  }

  await targetStorage.setItem(FEATURE_SETTINGS_STORAGE_KEY, nextSettings)
  return nextSettings
}
