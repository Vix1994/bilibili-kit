import { useEffect, useState } from 'react'
import RadioGroup from '@/components/RadioGroup'
import SCList from '@/components/ScList'
import { processData, processPosition, processSize } from '@/utils'
import { PositionEnum } from '@/constant'
import { DEFAULT_FEATURE_SETTINGS, getFeatureSettings, setFeatureSetting } from '@/utils/settings'
import { createTestScData } from '@/utils/testSc'

import './app.less'
import type { sizeEnum } from '@/constant'
import type { DanmuDataProps } from '@/utils'
import type { FeatureSettings } from '@/utils/settings'

function App() {
  const [position, setPosition] = useState<PositionEnum>(PositionEnum.BOTTOM_LEFT)
  const [featureSettings, setFeatureSettingsState] = useState<FeatureSettings>(DEFAULT_FEATURE_SETTINGS)
  const versionLabel = `v${browser.runtime.getManifest().version}`

  useEffect(() => {
    processData(createTestScData())

    // 获取保存的位置设置
    void (async () => {
      try {
        const savedPosition = await storage.getItem('local:UIPosition')
        if (savedPosition && Object.values(PositionEnum).includes(savedPosition as PositionEnum))
          setPosition(savedPosition as PositionEnum)

        setFeatureSettingsState(await getFeatureSettings())
      }
      catch (error) {
        console.error('获取设置失败:', error)
      }
    })()
  }, [])

  const handleSizeChange = (v: sizeEnum) => {
    processSize(v)
    void onResize(v)
  }

  const handlePositionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPosition = e.target.value as PositionEnum
    setPosition(newPosition)
    processPosition(newPosition)
    void onChangePosition(newPosition)
  }

  const handleFeatureToggle = (key: keyof FeatureSettings) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const checked = e.target.checked
      void (async () => {
        const nextSettings = await setFeatureSetting(key, checked)
        setFeatureSettingsState(nextSettings)
        await sendMessageToActiveTab({ featureSettings: nextSettings })
      })()
    }
  }

  const handleTestSc = () => {
    const testScData = createTestScData()
    processData(testScData)
    void sendMessageToActiveTab({ testScData })
  }

  return (
    <div className="popup-wrap">
      <section className="section">
        <div className="section-heading">
          <legend className="title">功能开关</legend>
          <span className="status">{versionLabel}</span>
        </div>
        <label className="switch-row">
          <span>
            <strong>全屏醒目留言</strong>
            <small>直播间全屏时显示 SC 列表</small>
          </span>
          <input
            type="checkbox"
            checked={featureSettings.fullscreenScEnabled}
            onChange={handleFeatureToggle('fullscreenScEnabled')}
          />
        </label>
        <label className="switch-row">
          <span>
            <strong>评论 IP 属地</strong>
            <small>在 B 站评论区注入 IP 属地脚本</small>
          </span>
          <input
            type="checkbox"
            checked={featureSettings.ipLocationEnabled}
            onChange={handleFeatureToggle('ipLocationEnabled')}
          />
        </label>
      </section>
      <div className="divider"></div>
      <legend className="title">SC初始位置</legend>
      <select
        className="position-select"
        value={position}
        onChange={handlePositionChange}
      >
        <option value={PositionEnum.TOP_LEFT}>左上</option>
        <option value={PositionEnum.TOP_RIGHT}>右上</option>
        <option value={PositionEnum.BOTTOM_LEFT}>左下</option>
        <option value={PositionEnum.BOTTOM_RIGHT}>右下</option>
      </select>
      <div className="divider"></div>
      <legend className="title">UI大小</legend>
      <RadioGroup onChange={handleSizeChange} />
      <div className="divider"></div>
      <legend className="title">示例：</legend>
      <button type="button" className="test-sc-button" onClick={handleTestSc}>
        测试 SC
      </button>
      <SCList scDocument={document} />
    </div>
  )
}

async function onResize(size: sizeEnum) {
  // 存着，不然下次点击popup就没有了
  await storage.setItem<sizeEnum>('local:UISize', size)
  await sendMessageToActiveTab({ size })
}

async function onChangePosition(position: PositionEnum) {
  // 保存位置设置
  await storage.setItem<PositionEnum>('local:UIPosition', position)
  await sendMessageToActiveTab({ position })
}

async function sendMessageToActiveTab(message: {
  size?: sizeEnum
  position?: PositionEnum
  featureSettings?: FeatureSettings
  testScData?: DanmuDataProps
}) {
  const [tab] = await browser.tabs.query({
    active: true,
    currentWindow: true,
  })

  if (!tab?.id)
    return

  try {
    await browser.tabs.sendMessage(tab.id, message)
  }
  catch (error) {
    console.warn('当前页面未加载B站助手content script，设置已保存。', error)
  }
}

export default App
