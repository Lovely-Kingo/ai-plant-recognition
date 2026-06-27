# 操作指南

## 一、修改学号姓名（必做）

打开 `config/user-config.js`，修改为你的真实信息：

```js
const userInfo = {
  studentId: '你的学号',              // ← 改这里
  name: '你的姓名',                   // ← 改这里
  className: '移动终端跨平台开发技术',
  school: '你的学校'                  // ← 可选
}
```

前端首页顶部和底部都会显示这些信息。

## 二、配置百度AI（必做）

1. 访问 https://console.bce.baidu.com/ai/
2. 创建「图像识别」应用，获取 `API Key` 和 `Secret Key`
3. 开通「植物识别」服务（免费）
4. 打开 `uniCloud-aliyun/cloudfunctions/plant-recognize/index.js`，修改顶部两行：

```js
const BAIDU_API_KEY = '你的API_KEY'        // ← 改这里
const BAIDU_SECRET_KEY = '你的SECRET_KEY'  // ← 改这里
```

## 三、关联 uniCloud（必做）

1. 用 HBuilderX 打开本项目
2. 右键 `uniCloud-aliyun` 文件夹 → 「关联云服务空间」
3. 创建或选择一个阿里云服务空间
4. 右键 `cloudfunctions` 文件夹 → 「上传所有云函数」
5. 右键 `database/plant_history.schema.json` → 「上传」

## 四、推送到 GitHub

代码已初始化 git 仓库并提交（分支：main，17个文件）。选择以下任一方式推送：

### 方式A：用 GitHub CLI（已安装，推荐）

打开 HBuilderX 内置终端或 Git Bash，依次执行：

```bash
# 1. 认证GitHub（选择GitHub.com → HTTPS → 浏览器认证）
"C:\Program Files\GitHub CLI\gh.exe" auth login

# 2. 进入项目目录
cd "C:\Users\吴奇霖\WorkBuddy\2026-06-27-14-50-03\ai-plant-recognition"

# 3. 创建远程仓库并推送（一步完成）
"C:\Program Files\GitHub CLI\gh.exe" repo create ai-plant-recognition --public --source=. --remote=origin --push
```

推送成功后，终端会输出仓库链接。

### 方式B：网页创建 + 命令推送

1. 在 GitHub 网页新建空仓库 `ai-plant-recognition`（不勾选 README / .gitignore / License）
2. 在终端执行：

```bash
cd "C:\Users\吴奇霖\WorkBuddy\2026-06-27-14-50-03\ai-plant-recognition"
git remote add origin https://github.com/你的用户名/ai-plant-recognition.git
git push -u origin main
```

推送时会自动弹出浏览器登录 GitHub（Git Credential Manager 处理），登录后自动完成推送。

## 五、运行项目

在 HBuilderX 中打开项目后：

| 平台 | 操作 |
|------|------|
| 微信小程序 | 运行 → 运行到小程序模拟器 → 微信开发者工具 |
| H5 网页 | 运行 → 运行到浏览器 |
| App | 运行 → 运行到手机或模拟器 |

## 六、录屏解说

参考 `RECORDING_SCRIPT.md` 中的脚本，录制 5 分钟内的解说视频。

建议流程：
1. 先修改学号姓名 → 运行项目 → 确认界面正常
2. 配置百度API → 上传云函数 → 测试拍照识别
3. 开始录屏，按脚本解说
4. 录制完毕保存为 mp4

## 文件清单

```
ai-plant-recognition/
├── README.md                          # 项目说明
├── SETUP_GUIDE.md                     # 本文件（操作指南）
├── RECORDING_SCRIPT.md                # 录屏解说脚本
├── .gitignore
├── App.vue                            # 应用入口
├── main.js                            # JS入口
├── pages.json                         # 页面路由
├── manifest.json                      # 应用配置
├── uni.scss                           # 全局样式变量
├── config/
│   └── user-config.js                 # ★ 学号姓名配置
├── utils/
│   └── image.js                       # 图片转base64工具
├── pages/
│   ├── index/index.vue                # 首页（学号姓名+拍照）
│   ├── result/result.vue              # 识别结果页
│   └── history/history.vue            # 历史记录页
└── uniCloud-aliyun/
    ├── cloudfunctions/
    │   ├── plant-recognize/index.js   # ★ 植物识别云函数（配置百度API）
    │   └── get-history/index.js       # 历史记录云函数
    └── database/
        └── plant_history.schema.json  # 数据库表结构
```
