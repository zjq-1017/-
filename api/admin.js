/**
 * 管理端相关API
 */

import { get, post, put, del } from '@/utils/request'

/**
 * 管理员登录
 */
export const adminLogin = (data) => {
  return post('/admin/login', data)
}

/**
 * 获取管理后台统计数据
 */
export const getAdminStats = () => {
  return get('/admin/stats')
}

/**
 * 获取用户审核列表
 */
export const getUserAuditList = (params) => {
  return get('/admin/user/audit', params)
}

/**
 * 通过用户审核
 */
export const approveUser = (id) => {
  return post(`/admin/user/approve/${id}`)
}

/**
 * 拒绝用户审核
 */
export const rejectUser = (id) => {
  return post(`/admin/user/reject/${id}`)
}

/**
 * 获取餐厅列表（管理端）
 */
export const getRestaurantList = (params) => {
  return get('/admin/restaurant/list', params)
}

/**
 * 添加餐厅
 */
export const addRestaurant = (data) => {
  return post('/admin/restaurant/add', data)
}

/**
 * 更新餐厅
 */
export const updateRestaurant = (id, data) => {
  return put(`/admin/restaurant/update/${id}`, data)
}

/**
 * 删除餐厅
 */
export const deleteRestaurant = (id) => {
  return del(`/admin/restaurant/delete/${id}`)
}

/**
 * 获取系统问题列表
 */
export const getSystemIssues = (params) => {
  return get('/admin/system/issues', params)
}

/**
 * 标记问题已处理
 */
export const resolveIssue = (id) => {
  return post(`/admin/system/resolve/${id}`)
}

export default {
  adminLogin,
  getAdminStats,
  getUserAuditList,
  approveUser,
  rejectUser,
  getRestaurantList,
  addRestaurant,
  updateRestaurant,
  deleteRestaurant,
  getSystemIssues,
  resolveIssue
}

