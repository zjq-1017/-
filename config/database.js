/**
 * 数据库配置
 * 本地开发环境配置
 */

// 数据库连接配置
export const dbConfig = {
  // MySQL配置示例
  mysql: {
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'your_password',
    database: 'your_database_name',
    charset: 'utf8mb4'
  },
  
  // MongoDB配置示例
  mongodb: {
    url: 'mongodb://localhost:27017',
    database: 'your_database_name'
  },
  
  // SQLite配置示例（适合本地开发）
  sqlite: {
    path: './data/database.db'
  }
}

// API服务地址配置
export const apiConfig = {
  // 本地开发服务器地址
  baseURL: 'http://localhost:3000/api',
  
  // 超时时间（毫秒）
  timeout: 10000,
  
  // 是否开启调试模式
  debug: true
}

// 本地存储配置
export const storageConfig = {
  // 用户信息存储key
  userInfoKey: 'userInfo',
  
  // Token存储key
  tokenKey: 'token',
  
  // 其他配置存储key
  settingsKey: 'appSettings'
}

export default {
  dbConfig,
  apiConfig,
  storageConfig
}

