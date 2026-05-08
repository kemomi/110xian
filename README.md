# 遥遥领先前端语音模拟

基于 Vue 3 + Vite 的趣味演示项目，点击页面元素即可播放单次语音音频。

## 功能一览

- 📱 手机页面：点击手机图片播放单次语音
- 🚗 车页面：点击车身播放单次语音
- 🐱 猫页面：模拟连接 WiFi“wifi-遥遥领先”，连接后播放单次语音

## 音频说明

项目内置多个语音文件，所有播放行为均为单次播放，不会循环：

- `src/assets/sounds/yaoyao1.mp3`
- `src/assets/sounds/yaoyao2.mp3`
- `src/assets/sounds/yaoyao3.mp3`
- `src/assets/sounds/yaoyao4.mp3`
- `src/assets/sounds/遥遥领先-产品.mp3`

当前音频逻辑由 `src/utils/audio.js` 管理，页面交互会创建新的 `Audio` 实例并确保 `loop = false`，从而保证每次点击只播放一次。

## 技术栈

- Vue 3（Composition API）
- Vue Router
- Vite
- 原生 CSS
- 浏览器 Audio API

## 项目结构

```
110xian/
├─ index.html
├─ package.json
├─ vite.config.js
├─ src/
│  ├─ main.js
│  ├─ App.vue
│  ├─ router/
│  │  └─ index.js
│  ├─ pages/
│  │  ├─ PhonePage.vue
│  │  ├─ CarPage.vue
│  │  └─ CatPage.vue
│  ├─ utils/
│  │  └─ audio.js
│  └─ assets/
│     ├─ images/
│     │  ├─ phone.png
│     │  ├─ car.png
│     │  └─ cat.png
│     └─ sounds/
│        ├─ yaoyao1.mp3
│        ├─ yaoyao2.mp3
│        ├─ yaoyao3.mp3
│        ├─ yaoyao4.mp3
│        └─ 遥遥领先-产品.mp3
```

## 本地运行

```bash
npm install
npm run dev
```

打开浏览器并访问：

```text
http://localhost:5173
```

## 说明

- `src/utils/audio.js` 负责加载多个音频文件，并提供通用播放函数。
- 页面组件通过 `vue-router` 路由切换。
- 已注册路由：`/phone`、`/car`、`/cat`。

## 贡献指南

欢迎新增页面：

1. 在 `src/pages/` 下新增 `.vue` 页面组件
2. 在 `src/router/index.js` 注册新路由
3. 提交 Pull Request

示例：添加 `RocketPage.vue`，并注册路径 `/rocket`

