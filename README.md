# 微信小程序项目（本地开发版）

基于 uni-app 和 Vue 3 开发的微信小程序框架，**仅用于本地开发，不上线**。

## 技术栈

- **框架**: uni-app
- **Vue版本**: Vue 3
- **开发语言**: JavaScript/TypeScript
- **样式**: SCSS
- **数据库**: 本地数据库（MySQL/MongoDB/SQLite等）

## 项目结构

```
├── api/                # API接口目录
│   └── example.js     # API接口示例
├── config/             # 配置文件目录
│   └── database.js    # 数据库配置
├── pages/              # 页面目录
│   └── index/         # 首页
├── utils/              # 工具函数目录
│   ├── request.js     # 网络请求工具
│   ├── storage.js     # 本地存储工具
│   └── common.js      # 通用工具函数
├── components/         # 组件目录
├── static/            # 静态资源目录
├── App.vue            # 应用入口文件
├── main.js            # 入口文件
├── manifest.json      # 应用配置文件
├── pages.json         # 页面路由配置
└── uni.scss          # 全局样式变量
```

## 快速开始

### 1. 安装依赖

```bash
npm install
# 或
yarn install
```

### 2. 配置本地开发环境

#### 2.1 配置小程序 AppID（可选）

由于是本地开发，可以不填写真实的 AppID，使用测试号即可。在 `manifest.json` 中：

```json
"mp-weixin": {
  "appid": ""  // 留空或使用测试号
}
```

**注意**: `urlCheck` 已设置为 `false`，允许本地开发时访问本地服务器。

#### 2.2 配置数据库连接

在 `config/database.js` 文件中配置你的数据库连接信息：

```javascript
export const dbConfig = {
  mysql: {
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'your_password',
    database: 'your_database_name'
  }
}
```

#### 2.3 配置API服务地址

在 `utils/request.js` 文件中修改本地后端服务地址：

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

### 4. 后端服务

确保你的后端服务已启动，并且：

- 后端服务运行在配置的地址（如 `http://localhost:3000`）
- 已配置好数据库连接
- API接口已实现（参考 `api/example.js` 中的示例）

## 工具函数使用

### 网络请求

```javascript
import { get, post } from '@/utils/request'

// GET请求
const data = await get('/api/list', { page: 1, size: 10 })

// POST请求
const result = await post('/api/create', { name: 'test' })
```

### 本地存储

```javascript
import { setStorage, getStorage, setUserInfo, getUserInfo } from '@/utils/storage'

// 存储数据
setStorage('key', 'value')
setUserInfo({ id: 1, name: 'test' })

// 读取数据
const value = getStorage('key')
const userInfo = getUserInfo()
```

### 通用工具

```javascript
import { formatDate, showLoading, showSuccess } from '@/utils/common'

// 格式化日期
const dateStr = formatDate(new Date(), 'YYYY-MM-DD')

// 显示加载提示
showLoading('加载中...')
showSuccess('操作成功')
```

## API接口开发

在 `api/` 目录下创建接口文件，参考 `api/example.js`：

```javascript
import { get, post } from '@/utils/request'

export const getList = (params) => {
  return get('/list', params)
}
```

在页面中使用：

```javascript
import { getList } from '@/api/example'

const loadData = async () => {
  const result = await getList({ page: 1 })
  console.log(result)
}
```

## 开发规范

### 页面创建

1. 在 `pages` 目录下创建页面文件夹
2. 在 `pages.json` 中注册页面路由
3. 使用 Vue 3 Composition API 编写页面逻辑

### 组件使用

- 组件放在 `components` 目录
- 使用 `easycom` 自动导入（已在 `pages.json` 中配置）

### 样式规范

- 使用 `rpx` 作为单位（响应式像素单位）
- 全局样式变量定义在 `uni.scss` 中
- 页面样式使用 `<style lang="scss" scoped>`

## 注意事项

1. 微信小程序有包大小限制，注意控制项目体积
2. 部分 Vue 语法在小程序中不支持，请参考 uni-app 文档
3. 使用 `uni.xxx` API 替代浏览器原生 API

## 参考文档

- [uni-app 官方文档](https://uniapp.dcloud.net.cn/)
- [Vue 3 官方文档](https://cn.vuejs.org/)
- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)

## License

MIT

