/**
 * API接口示例
 * 根据你的实际后端接口进行修改
 */

import { get, post, put, del } from '@/utils/request'

/**
 * 示例：获取列表数据
 */
export const getList = (params) => {
  return get('/list', params)
}

/**
 * 示例：获取详情
 */
export const getDetail = (id) => {
  return get(`/detail/${id}`)
}

/**
 * 示例：创建数据
 */
export const createData = (data) => {
  return post('/create', data)
}

/**
 * 示例：更新数据
 */
export const updateData = (id, data) => {
  return put(`/update/${id}`, data)
}

/**
 * 示例：删除数据
 */
export const deleteData = (id) => {
  return del(`/delete/${id}`)
}

/**
 * 用户登录
 */
export const login = (username, password) => {
  return post('/auth/login', {
    username,
    password
  })
}

/**
 * 用户注册
 */
export const register = (data) => {
  return post('/auth/register', data)
}

/**
 * 获取用户信息
 */
export const getUserInfo = () => {
  return get('/user/info')
}

// 导出所有API
export default {
  getList,
  getDetail,
  createData,
  updateData,
  deleteData,
  login,
  register,
  getUserInfo
}

