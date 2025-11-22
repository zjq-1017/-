/**
 * 课程表/日程表相关API
 */

import { get, post, put, del } from '@/utils/request'

/**
 * 获取课程表
 */
export const getSchedule = () => {
  return get('/schedule/list')
}

/**
 * 导入课程表
 */
export const importSchedule = (file) => {
  return post('/schedule/import', file)
}

/**
 * 添加课程
 */
export const addCourse = (data) => {
  return post('/schedule/add', data)
}

/**
 * 更新课程
 */
export const updateCourse = (id, data) => {
  return put(`/schedule/update/${id}`, data)
}

/**
 * 删除课程
 */
export const deleteCourse = (id) => {
  return del(`/schedule/delete/${id}`)
}

/**
 * 分析空闲时间
 */
export const analyzeFreeTime = () => {
  return get('/schedule/free-time')
}

export default {
  getSchedule,
  importSchedule,
  addCourse,
  updateCourse,
  deleteCourse,
  analyzeFreeTime
}

