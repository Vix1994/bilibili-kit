import { findAddedVideoElement, findFullscreenIframe } from '@/utils/dom'

describe('dom helpers', () => {
  it('finds the first iframe that allows fullscreen', () => {
    const iframe = { allowFullscreen: true } as HTMLIFrameElement
    const root = {
      querySelectorAll: jest.fn().mockReturnValue([
        { allowFullscreen: false },
        iframe,
      ]),
    } as unknown as ParentNode

    expect(findFullscreenIframe(root)).toBe(iframe)
  })

  it('finds a video element inside added nodes', () => {
    const video = {
      nodeName: 'VIDEO',
      childNodes: [],
    } as unknown as HTMLVideoElement
    const wrapper = {
      nodeName: 'DIV',
      childNodes: [video],
    } as unknown as Node

    expect(findAddedVideoElement(wrapper)).toBe(video)
  })
})
