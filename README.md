# 饭搭子小程序

一个基于 uni-app 和 Vue 3 开发的微信小程序，帮助用户找到合适的饭搭子，实现智能匹配和美食推荐。

## 项目简介

**饭搭子小程序**是一款可爱的微信小程序，采用粉色系渐变设计风格，提供友好的用户体验，让寻找饭友变得简单有趣。

## 技术栈

- **框架**: uni-app
- **Vue版本**: Vue 3 (Composition API)
- **开发语言**: JavaScript
- **样式**: SCSS
- **构建工具**: Vite

## 项目结构

```
├── api/                    # API接口目录
│   ├── admin.js           # 管理端接口
│   ├── location.js        # 定位相关接口
│   ├── match.js           # 匹配相关接口
│   ├── partner.js         # 饭搭子相关接口
│   ├── questionnaire.js   # 问卷相关接口
│   ├── restaurant.js     # 餐厅相关接口
│   └── schedule.js       # 课程表相关接口
├── components/            # 组件目录
├── config/                # 配置文件目录
│   └── database.js       # 数据库配置
├── pages/                 # 页面目录
│   ├── admin/            # 管理端页面
│   ├── find-partner/     # 寻找饭搭子页面
│   ├── food/             # 美食推荐页面
│   ├── index/            # 首页
│   ├── location/         # 定位页面
│   ├── match-partner/    # 匹配饭搭子页面
│   ├── profile/          # 个人中心页面
│   ├── questionnaire/    # 问卷页面
│   └── schedule/         # 课程表页面
├── static/               # 静态资源目录
├── utils/                # 工具函数目录
│   ├── request.js        # 网络请求封装
│   ├── storage.js        # 本地存储封装
│   └── common.js         # 通用工具函数
├── App.vue               # 应用入口文件
├── main.js               # 入口文件
├── manifest.json        # 应用配置文件
├── pages.json            # 页面路由配置
└── uni.scss             # 全局样式变量
```

## 核心功能

- 🍽️ **寻找饭搭子** - 浏览和发布寻找饭搭子信息
- 💫 **智能匹配** - 根据偏好和时间智能匹配饭搭子
- 🍜 **美食推荐** - 浏览餐厅列表和详情
- 📋 **调查问卷** - 填写个人偏好设置
- 📅 **课程表管理** - 导入课程表，智能分析空闲时间
- 📍 **会面定位** - 实时位置共享和导航
- 👤 **个人中心** - 个人信息和设置管理
- 🔐 **管理后台** - 用户审核、餐厅管理、系统管理

## 快速开始

### 1. 安装依赖

```bash
npm install
# 或
yarn install
```

### 2. 配置开发环境

#### 配置小程序 AppID

在 `manifest.json` 中配置：

```json
"mp-weixin": {
  "appid": "",  // 留空或使用测试号
  "urlCheck": false  // 本地开发设置为false
}
```

#### 配置API服务地址

在 `utils/request.js` 中修改：

```javascript
const BASE_URL = 'http://localhost:3000/api' // 修改为你的后端服务地址
```

### 3. 启动开发

#### 方式一：使用微信开发者工具

1. 打开微信开发者工具
2. 选择"导入项目"
3. 选择项目目录
4. 点击"编译"即可开始开发

#### 方式二：使用 HBuilderX

1. 使用 HBuilderX 打开项目文件夹
2. 点击运行 -> 运行到小程序模拟器 -> 微信开发者工具

## 设计特色

- **可爱活泼的设计风格** - 粉色系渐变主题
- **丰富的动画效果** - bounce、sparkle、pulse等
- **友好的用户体验** - 简洁直观的界面布局
- **Emoji装饰** - 增加趣味性和亲和力

## 文档

- [小程序说明文档](./小程序说明文档.md) - 完整的功能说明和使用指南
- [Git上传操作指南](./Git上传操作指南.md) - Git操作说明
- [项目功能说明](./项目功能说明.md) - 功能模块说明

## 开发规范

### 页面创建

1. 在 `pages` 目录下创建页面文件夹
2. 在 `pages.json` 中注册页面路由
3. 使用 Vue 3 Composition API 编写页面逻辑

### 样式规范

- 使用 `rpx` 作为单位（响应式像素单位）
- 全局样式变量定义在 `uni.scss` 中
- 页面样式使用 `<style lang="scss" scoped>`

## 注意事项

1. 微信小程序有包大小限制，注意控制项目体积
2. 部分 Vue 语法在小程序中不支持，请参考 uni-app 文档
3. 使用 `uni.xxx` API 替代浏览器原生 API
4. 定位功能需要在小程序中配置位置权限

## 参考文档

- [uni-app 官方文档](https://uniapp.dcloud.net.cn/)
- [Vue 3 官方文档](https://cn.vuejs.org/)
- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)

## License

MIT
