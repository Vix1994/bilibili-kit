# Chrome Store Listing Draft

## Extension Name

Bilibili Kit

## Short Description

B站直播与评论增强助手，支持全屏显示醒目留言和评论区 IP 属地。

## Detailed Description

Bilibili Kit 是面向 B 站网页的浏览器插件，当前提供直播间全屏醒目留言显示、评论区 IP 属地增强和 popup 设置面板。

主要功能：

- 直播间全屏或网页全屏时显示醒目留言列表。
- 支持调整 SC 列表初始位置和 UI 大小。
- 支持开启或关闭全屏醒目留言功能。
- 支持开启或关闭评论区 IP 属地增强。
- 设置会保存在浏览器本地 storage 中。

## Permissions

- `storage`: 保存功能开关、SC 位置和 UI 大小设置。
- `tabs`: 向当前活动标签页发送 popup 中的设置变更。
- `*://*.bilibili.com/*`: 在 B 站页面运行直播和评论增强脚本。

## Screenshot Checklist

- Popup 功能开关与 SC 设置界面。
- 直播间全屏状态下的 SC 列表。
- 评论区 IP 属地显示效果。
- Chrome 扩展详情页中的插件名称和图标。

## Release Notes

### 0.9.7 Fork Modernization

- Renamed the fork to Bilibili Kit.
- Added popup feature toggles for fullscreen SC and IP location.
- Added shared feature settings storage.
- Added settings, DOM helper, and Bilibili URL helper tests.
- Improved SC text readability for low-contrast colors.
- Built and packaged `.output/bilibili-kit-0.9.7-chrome.zip`.
