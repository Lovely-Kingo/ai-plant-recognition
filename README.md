# AI 植物识别小程序

> 基于 **uniapp + uniCloud + 百度AI视觉** 的智能植物识别应用

## 项目简介

跨平台植物识别小程序，用户拍照或上传图片，调用百度AI视觉接口识别植物种类，获取名称、置信度及百科信息。识别记录保存在uniCloud云端数据库，支持历史查看。前端界面显示开发者学号和姓名。

## 功能特性

- 📷 **拍照识别** — 调用摄像头拍摄植物，实时AI识别
- 🖼️ **相册上传** — 从相册选择图片识别
- 🌿 **智能识别** — 百度AI植物识别，支持万种植物
- 📖 **百科详情** — 返回植物百科描述和参考图片
- ☁️ **云端存储** — 识别记录保存到uniCloud数据库
- 📱 **跨平台** — 支持微信小程序 / H5 / App

## 技术架构

| 层级 | 技术方案 | 说明 |
|------|---------|------|
| 前端 | uniapp + Vue2 | 跨平台UI框架 |
| 云端 | uniCloud (阿里云) | Serverless云函数 + 云数据库 |
| AI能力 | 百度AI开放平台 | 植物识别API |

**架构流程：**
```
用户拍照 → 图片转base64 → uniCloud云函数 → 百度AI植物识别API
    → 返回结果 → 存入云数据库 → 前端展示
```

## 项目结构

```
ai-plant-recognition/
├── pages/
│   ├── index/              # 首页（学号姓名 + 拍照入口）
│   ├── result/             # 识别结果页（植物信息 + 百科）
│   └── history/            # 历史记录页
├── config/
│   └── user-config.js      # 用户信息配置（学号、姓名）
├── utils/
│   └── image.js            # 图片转base64工具（多端兼容）
├── uniCloud-aliyun/
│   ├── cloudfunctions/
│   │   ├── plant-recognize/  # 植物识别云函数（调用百度AI）
│   │   └── get-history/      # 获取历史记录云函数
│   └── database/
│       └── plant_history.schema.json  # 识别记录表结构
├── App.vue                 # 应用入口（全局样式 + globalData）
├── main.js                 # JS入口
├── pages.json              # 页面路由配置
├── manifest.json           # 应用配置
└── uni.scss                # 全局样式变量
```

## 快速开始

### 1. 环境准备

- [HBuilderX](https://www.dcloud.io/hbuilderx.html)（最新版）
- [百度AI开放平台](https://console.bce.baidu.com/ai/) 账号

### 2. 获取百度AI API Key

1. 访问百度AI开放平台控制台
2. 创建「图像识别」应用，获取 `API Key` 和 `Secret Key`
3. 开通「植物识别」服务

### 3. 配置项目

1. 用 HBuilderX 打开本项目
2. 修改 `config/user-config.js`，填入学号和姓名
3. 修改 `uniCloud-aliyun/cloudfunctions/plant-recognize/index.js` 顶部，填入百度AI的 `API_KEY` 和 `SECRET_KEY`

### 4. 关联 uniCloud

1. HBuilderX 中右键 `uniCloud-aliyun` 文件夹
2. 选择「关联云服务空间」
3. 创建或选择阿里云服务空间

### 5. 部署云函数和数据库

1. 右键 `cloudfunctions` → 「上传所有云函数」
2. 右键 `database/plant_history.schema.json` → 「上传」

### 6. 运行项目

- 微信小程序：运行到微信开发者工具
- H5：运行到浏览器
- App：运行到手机或模拟器

## 核心代码

### 1. 前端调用云函数（pages/index/index.vue）

```js
const cloudRes = await uniCloud.callFunction({
  name: 'plant-recognize',
  data: { image: base64 }
})
```

### 2. 云函数调用百度AI（plant-recognize/index.js）

```js
const apiUrl = 'https://aip.baidubce.com/rest/2.0/image-classify/v1/plant?access_token=' + token
const res = await uniCloud.httpclient.request(apiUrl, {
  method: 'POST',
  data: { image: imageBase64, baike_num: 3 },
  contentType: 'application/x-www-form-urlencoded',
  dataType: 'json'
})
```

### 3. 图片转base64（utils/image.js）

```js
export function imageToBase64(filePath) {
  return new Promise((resolve, reject) => {
    const fs = uni.getFileSystemManager()
    const base64 = fs.readFileSync(filePath, 'base64')
    resolve(base64)
  })
}
```

### 4. 用户信息显示（config/user-config.js）

```js
const userInfo = {
  studentId: 'YOUR_STUDENT_ID',
  name: 'YOUR_NAME',
  className: '移动终端跨平台开发技术'
}
```

## 前沿性说明

- **Serverless架构** — uniCloud云函数，无需自建服务器
- **AI视觉识别** — 百度AI深度学习模型，万种植物识别
- **跨平台开发** — 一套代码多端运行（小程序/H5/App）
- **云开发模式** — 前后端一体化，降低部署成本

## 作者信息

- 学号：YOUR_STUDENT_ID
- 姓名：YOUR_NAME
- 课程：移动终端跨平台开发技术

## License

MIT
