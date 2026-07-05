import {
  DEFAULT_FEATURE_SETTINGS,
  FEATURE_SETTINGS_STORAGE_KEY,
  getFeatureSettings,
  normalizeFeatureSettings,
  setFeatureSetting,
} from '@/utils/settings'

describe('feature settings', () => {
  it('returns defaults for invalid storage data', () => {
    expect(normalizeFeatureSettings(null)).toEqual(DEFAULT_FEATURE_SETTINGS)
    expect(normalizeFeatureSettings('bad-data')).toEqual(DEFAULT_FEATURE_SETTINGS)
  })

  it('merges partial storage data with defaults', () => {
    expect(normalizeFeatureSettings({ fullscreenScEnabled: false })).toEqual({
      fullscreenScEnabled: false,
      ipLocationEnabled: true,
    })
  })

  it('reads normalized settings from storage', async () => {
    const storageApi = {
      getItem: jest.fn().mockResolvedValue({ ipLocationEnabled: false }),
      setItem: jest.fn(),
    }

    await expect(getFeatureSettings(storageApi)).resolves.toEqual({
      fullscreenScEnabled: true,
      ipLocationEnabled: false,
    })
    expect(storageApi.getItem).toHaveBeenCalledWith(FEATURE_SETTINGS_STORAGE_KEY)
  })

  it('updates one setting without dropping the other setting', async () => {
    const storageApi = {
      getItem: jest.fn().mockResolvedValue({ fullscreenScEnabled: false, ipLocationEnabled: true }),
      setItem: jest.fn(),
    }

    await expect(setFeatureSetting('ipLocationEnabled', false, storageApi)).resolves.toEqual({
      fullscreenScEnabled: false,
      ipLocationEnabled: false,
    })
    expect(storageApi.setItem).toHaveBeenCalledWith(FEATURE_SETTINGS_STORAGE_KEY, {
      fullscreenScEnabled: false,
      ipLocationEnabled: false,
    })
  })
})
