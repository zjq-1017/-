/**
 * 饭搭子相关API
 */

import { get, post, put, del } from '@/utils/request'

/**
 * 获取饭搭子列表
 */
export const getPartnerList = (params) => {
  return get('/partner/list', params)
}

/**
 * 获取饭搭子详情
 */
export const getPartnerDetail = (id) => {
  return get(`/partner/detail/${id}`)
}

/**
 * 发布寻找饭搭子
 */
export const publishPartner = (data) => {
  return post('/partner/publish', data)
}

/**
 * 加入饭搭子
 */
export const joinPartner = (id) => {
  return post(`/partner/join/${id}`)
}

/**
 * 取消加入
 */
export const cancelJoin = (id) => {
  return post(`/partner/cancel/${id}`)
}

/**
 * 获取我的饭搭子列表
 */
export const getMyPartners = () => {
  return get('/partner/my')
}

export default {
  getPartnerList,
  getPartnerDetail,
  publishPartner,
  joinPartner,
  cancelJoin,
  getMyPartners
}

