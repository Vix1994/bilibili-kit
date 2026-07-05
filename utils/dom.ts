export function findFullscreenIframe(root: ParentNode = document): HTMLIFrameElement | undefined {
  return Array
    .from(root.querySelectorAll('iframe'))
    .find(item => item.allowFullscreen)
}

export function getVideoFromIframe(iframe?: HTMLIFrameElement): HTMLVideoElement | null {
  return iframe?.contentDocument?.querySelector('video') ?? null
}

export function getVideoDom(rootDocument: Document = document): HTMLVideoElement | null {
  return rootDocument.querySelector('video') || getVideoFromIframe(findFullscreenIframe(rootDocument))
}

export function appendStylesheet(targetDocument: Document, href: string): HTMLLinkElement {
  const link = targetDocument.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  targetDocument.head.appendChild(link)
  return link
}

export function findAddedVideoElement(dom: Node | ChildNode): HTMLVideoElement | null {
  if (dom.nodeName === 'VIDEO')
    return dom as HTMLVideoElement

  for (const childNode of dom.childNodes) {
    const videoElement = findAddedVideoElement(childNode)
    if (videoElement)
      return videoElement
  }

  return null
}
