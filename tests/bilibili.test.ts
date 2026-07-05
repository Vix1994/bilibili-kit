import { getLiveRoomShortId, isBilibiliUrl, isLiveRoomUrl } from '@/utils/bilibili'

describe('bilibili page helpers', () => {
  it('detects bilibili hosts', () => {
    expect(isBilibiliUrl('https://www.bilibili.com/video/BV1')).toBe(true)
    expect(isBilibiliUrl('https://live.bilibili.com/7777')).toBe(true)
    expect(isBilibiliUrl('https://example.com')).toBe(false)
    expect(isBilibiliUrl('not a url')).toBe(false)
  })

  it('detects live room urls', () => {
    expect(isLiveRoomUrl('https://live.bilibili.com/7777')).toBe(true)
    expect(isLiveRoomUrl('https://live.bilibili.com/blanc/7777')).toBe(false)
    expect(isLiveRoomUrl('https://www.bilibili.com/video/BV1')).toBe(false)
  })

  it('extracts the live room short id from a pathname', () => {
    expect(getLiveRoomShortId('/7777')).toBe('7777')
    expect(getLiveRoomShortId('/7777?foo=bar')).toBe('7777')
    expect(getLiveRoomShortId('/blanc/7777')).toBe('')
  })
})
