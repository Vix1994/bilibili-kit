import { hasMountElement, mount, unmount } from './utils'
import ObservePageFullScreen from './observePageFullScreen'
import { processData, processPosition, processSize } from '@/utils'
import { getFeatureSettings } from '@/utils/settings'
import type { PositionEnum, sizeEnum } from '@/constant'
import type { DanmuDataProps } from '@/utils'
import type { FeatureSettings } from '@/utils/settings'

interface BrowserMessage {
  size?: sizeEnum
  position?: PositionEnum
  featureSettings?: FeatureSettings
  testScData?: DanmuDataProps
}

let fullscreenScEnabled = true
let observersStarted = false

const fullScreenContentScript = defineContentScript({
  matches: ['https://live.bilibili.com/*'],
  async main() {
    fullscreenScEnabled = (await getFeatureSettings()).fullscreenScEnabled

    // 监听全屏模式
    startObservers()

    browser.runtime.onMessage.addListener((message: unknown) => {
      const msg = message as BrowserMessage
      if (msg.featureSettings) {
        fullscreenScEnabled = msg.featureSettings.fullscreenScEnabled
        if (!fullscreenScEnabled && hasMountElement())
          unmount('------全屏SC已关闭，清除完毕------')
        else if (fullscreenScEnabled && document.fullscreenElement)
          mount('------全屏SC已开启，bilibili-fullscreen-sc启动------')
      }

      if (msg.size)
        processSize(msg.size)

      if (msg.position)
        processPosition(msg.position)

      if (msg.testScData) {
        if (!hasMountElement())
          mount('------测试SC启动------', { connectLive: false })

        processData(msg.testScData)
      }
    })
  },
})

function startObservers() {
  if (observersStarted)
    return

  observersStarted = true

  document.addEventListener(
    'fullscreenchange',
    () => {
      if (!fullscreenScEnabled)
        return

      // 从全屏变为非全屏
      if (!document.fullscreenElement && hasMountElement()) {
        unmount('------全屏退出，清除完毕------')
        return
      }

      mount('------进入全屏，bilibili-fullscreen-sc启动------')
    },
    true,
  )

  // 监听网页全屏模式
  ObservePageFullScreen(() => fullscreenScEnabled)
}

export default fullScreenContentScript
