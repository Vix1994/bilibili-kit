function parseUrl(url: string) {
  try {
    return new URL(url)
  }
  catch {
    return null
  }
}

export function isBilibiliUrl(url: string): boolean {
  const parsedUrl = parseUrl(url)
  if (!parsedUrl)
    return false

  return parsedUrl.hostname === 'bilibili.com' || parsedUrl.hostname.endsWith('.bilibili.com')
}

export function isLiveRoomUrl(url: string): boolean {
  const parsedUrl = parseUrl(url)
  if (!parsedUrl)
    return false

  return parsedUrl.hostname === 'live.bilibili.com' && Boolean(getLiveRoomShortId(parsedUrl.pathname))
}

export function getLiveRoomShortId(pathname: string): string {
  return pathname.match(/^\/(\d+)/)?.[1] ?? ''
}
