# HBuilderX 配置说明

## 问题：uni is not a function

HBuilderX 使用自己的 uni-app CLI 工具，可能会与项目的 vite.config.js 冲突。

## 解决方案

### 方案1：删除或重命名 vite.config.js（推荐）

HBuilderX 会自动处理配置，通常不需要 vite.config.js 文件。

1. **重命名 vite.config.js**（保留作为备份）：
   - 将 `vite.config.js` 重命名为 `vite.config.js.bak`
   
2. **或者直接删除**：
   - 删除 `vite.config.js` 文件

3. **重新运行**：
   - 在 HBuilderX 中重新运行项目

### 方案2：使用简化的配置

如果必须保留 vite.config.js，使用最简单的配置：

```javascript
import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

export default defineConfig({
  plugins: [uni()]
})
```

### 方案3：检查 HBuilderX 插件

1. 在 HBuilderX 中：**工具** -> **插件安装**
2. 确保安装了 **"uni-app 编译"** 插件
3. 如果没有，点击安装

## 推荐操作

**最简单的方法**：删除或重命名 `vite.config.js`，让 HBuilderX 使用默认配置。

HBuilderX 会自动：
- 处理所有编译配置
- 管理依赖
- 配置路径别名（@ 符号）

## 路径别名

即使没有 vite.config.js，HBuilderX 也支持：
- `@/` 指向项目根目录
- `@/pages` 指向 pages 目录
- 等等

这些在 HBuilderX 中都是自动配置的。

