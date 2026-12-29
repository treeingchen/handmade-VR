# VR 實作：自製手把與手機 VR 遊戲

用 Android 手機、市售 VR 頭盔和自製 ESP32 藍牙手把，走進一座停電的地鐵站。

高二自主學習專題。

| 內容 | 位置 |
| --- | --- |
| 互動網頁 | `index.html`、`main.js`、`game.js`（素材站的 3D 模型） |
| 遊玩影片 | `video/play.mp4`（有聲） |
| 展覽留言牆（平板用） | `guestbook/` |
| 說明書 | `manual/`（準備中） |
| 遊戲 APK | Releases（準備中） |

## 素材來源

車站場景：EmacEArt，[PixelDrift: Metro Subway](https://assetstore.unity.com/packages/3d/environments/urban/pixeldrift-metro-subway-for-boomer-fps-vr-377470)（Unity Asset Store）

3D 繪圖：[three.js](https://threejs.org/)（MIT 授權）

本 repo 不含 Unity 專案原始檔與素材檔。

修改 `main.js` 或 `game.js` 後，把 `index.html` 最後兩行的 `?v=` 數字加一，瀏覽器才會抓到新版。
