import { getFeatureSettings } from '@/utils/settings'
import type { FeatureSettings } from '@/utils/settings'

interface BrowserMessage {
  featureSettings?: FeatureSettings
}

let ipLocationEnabled = true
let scriptsInjected = false

const ipLocationContentScript = defineContentScript({
  matches: ['https://*.bilibili.com/*'],
  runAt: 'document_start',
  async main() {
    ipLocationEnabled = (await getFeatureSettings()).ipLocationEnabled

    browser.runtime.onMessage.addListener((message: unknown) => {
      const msg = message as BrowserMessage
      if (!msg.featureSettings)
        return

      ipLocationEnabled = msg.featureSettings.ipLocationEnabled
      if (ipLocationEnabled && document.head)
        initScripts()
    })

    if (!ipLocationEnabled)
      return

    // 检查 head 是否已存在
    if (document.head) {
      initScripts()
      return
    }

    // 如果 head 还不存在，使用 MutationObserver 监听它的出现
    const observer = new MutationObserver((_, obs) => {
      if (document.head) {
        obs.disconnect() // 停止观察
        if (ipLocationEnabled)
          initScripts()
      }
    })

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    })

    function initScripts() {
      if (scriptsInjected)
        return

      scriptsInjected = true
      const proxyScript = document.createElement('script')
      // @ts-expect-error: 实际有
      proxyScript.src = browser.runtime.getURL('hook-vue3-proxy.js')

      proxyScript.onload = function () {
        console.log('Local script loaded successfully!')
        proxyScript.remove()

        const ipScript = document.createElement('script')
        // @ts-expect-error: 实际有
        ipScript.src = browser.runtime.getURL('bilibili-web-show-ip-location.user.js')

        ipScript.onload = function () {
          console.log('Local script loaded successfully!')
          ipScript.remove()
        }

        document.head.appendChild(ipScript)
      }

      document.head.appendChild(proxyScript)
    }
  },
})

export default ipLocationContentScript
