/**
 * 本地存储工具
 * 封装uni.setStorageSync和uni.getStorageSync
 */

/**
 * 设置存储
 */
export const setStorage = (key, value) => {
  try {
    uni.setStorageSync(key, value)
    return true
  } catch (e) {
    console.error('存储失败:', e)
    return false
  }
}

/**
 * 获取存储
 */
export const getStorage = (key, defaultValue = null) => {
  try {
    const value = uni.getStorageSync(key)
    return value !== '' ? value : defaultValue
  } catch (e) {
    console.error('读取存储失败:', e)
    return defaultValue
  }
}

/**
 * 删除存储
 */
export const removeStorage = (key) => {
  try {
    uni.removeStorageSync(key)
    return true
  } catch (e) {
    console.error('删除存储失败:', e)
    return false
  }
}

/**
 * 清空所有存储
 */
export const clearStorage = () => {
  try {
    uni.clearStorageSync()
    return true
  } catch (e) {
    console.error('清空存储失败:', e)
    return false
  }
}

/**
 * 存储用户信息
 */
export const setUserInfo = (userInfo) => {
  return setStorage('userInfo', userInfo)
}

/**
 * 获取用户信息
 */
export const getUserInfo = () => {
  return getStorage('userInfo', {})
}

/**
 * 存储Token
 */
export const setToken = (token) => {
  return setStorage('token', token)
}

/**
 * 获取Token
 */
export const getToken = () => {
  return getStorage('token', '')
}

/**
 * 清除登录信息
 */
export const clearAuth = () => {
  removeStorage('userInfo')
  removeStorage('token')
}

export default {
  setStorage,
  getStorage,
  removeStorage,
  clearStorage,
  setUserInfo,
  getUserInfo,
  setToken,
  getToken,
  clearAuth
}

