/**
 * 餐厅相关API
 */

import { get, post, put, del } from '@/utils/request'

/**
 * 获取餐厅列表
 */
export const getRestaurantList = (params) => {
  return get('/restaurant/list', params)
}

/**
 * 获取餐厅详情
 */
export const getRestaurantDetail = (id) => {
  return get(`/restaurant/detail/${id}`)
}

/**
 * 获取推荐餐厅
 */
export const getRecommendRestaurants = () => {
  return get('/restaurant/recommend')
}

/**
 * 搜索餐厅
 */
export const searchRestaurants = (keyword) => {
  return get('/restaurant/search', { keyword })
}

/**
 * 添加餐厅（管理员）
 */
export const addRestaurant = (data) => {
  return post('/admin/restaurant/add', data)
}

/**
 * 更新餐厅信息（管理员）
 */
export const updateRestaurant = (id, data) => {
  return put(`/admin/restaurant/update/${id}`, data)
}

/**
 * 删除餐厅（管理员）
 */
export const deleteRestaurant = (id) => {
  return del(`/admin/restaurant/delete/${id}`)
}

export default {
  getRestaurantList,
  getRestaurantDetail,
  getRecommendRestaurants,
  searchRestaurants,
  addRestaurant,
  updateRestaurant,
  deleteRestaurant
}

