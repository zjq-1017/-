/**
 * 调查问卷相关API
 */

import { get, post } from '@/utils/request'

/**
 * 提交问卷
 */
export const submitQuestionnaire = (data) => {
  return post('/questionnaire/submit', data)
}

/**
 * 获取我的问卷
 */
export const getMyQuestionnaire = () => {
  return get('/questionnaire/my')
}

export default {
  submitQuestionnaire,
  getMyQuestionnaire
}

