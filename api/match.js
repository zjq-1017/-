/**
 * 匹配相关API
 */

import { get, post, put } from '@/utils/request'

/**
 * 开始匹配
 */
export const startMatch = (data) => {
  return post('/match/start', data)
}

/**
 * 确认匹配
 */
export const confirmMatch = (matchId) => {
  return post(`/match/confirm/${matchId}`)
}

/**
 * 取消匹配
 */
export const cancelMatch = (matchId) => {
  return post(`/match/cancel/${matchId}`)
}

/**
 * 获取匹配信息
 */
export const getMatchInfo = (matchId) => {
  return get(`/match/info/${matchId}`)
}

/**
 * 获取我的匹配记录
 */
export const getMyMatches = () => {
  return get('/match/my')
}

export default {
  startMatch,
  confirmMatch,
  cancelMatch,
  getMatchInfo,
  getMyMatches
}

