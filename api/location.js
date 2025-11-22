/**
 * 定位相关API
 */

import { get, post } from '@/utils/request'

/**
 * 更新位置
 */
export const updateLocation = (data) => {
  return post('/location/update', data)
}

/**
 * 获取对方位置
 */
export const getPartnerLocation = (matchId) => {
  return get(`/location/partner/${matchId}`)
}

/**
 * 获取会面地点信息
 */
export const getMeetingLocation = (matchId) => {
  return get(`/location/meeting/${matchId}`)
}

export default {
  updateLocation,
  getPartnerLocation,
  getMeetingLocation
}

