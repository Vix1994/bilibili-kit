import type { DanmuDataProps } from '@/utils'

export function createTestScData(): DanmuDataProps {
  const now = Date.now()

  return {
    data: {
      user_info: {
        face: '',
        face_frame: '',
        uname: 'Bilibili Kit',
        name_color: '#ffffff',
      },
      price: 30,
      message: `这是一条测试 SC ${new Date(now).toLocaleTimeString()}`,
      message_font_color: '#ffffff',
      background_bottom_color: '#1f2937',
      background_color: '#1677ff',
      time: 20,
      id: now,
      delay: 0,
    },
  }
}
