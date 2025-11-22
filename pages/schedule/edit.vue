<template>
  <view class="container">
    <view class="header">
      <text class="title">编辑课程表</text>
    </view>

    <view class="form-container">
      <view class="form-item">
        <text class="label">课程名称 *</text>
        <input class="input" v-model="formData.courseName" placeholder="请输入课程名称" />
      </view>

      <view class="form-item">
        <text class="label">上课时间 *</text>
        <view class="time-row">
          <picker mode="time" :value="formData.startTime" @change="onStartTimeChange">
            <view class="time-picker">{{ formData.startTime || '开始时间' }}</view>
          </picker>
          <text class="separator">-</text>
          <picker mode="time" :value="formData.endTime" @change="onEndTimeChange">
            <view class="time-picker">{{ formData.endTime || '结束时间' }}</view>
          </picker>
        </view>
      </view>

      <view class="form-item">
        <text class="label">上课地点 *</text>
        <input class="input" v-model="formData.location" placeholder="请输入上课地点" />
      </view>

      <view class="form-item">
        <text class="label">上课日期 *</text>
        <view class="days-selector">
          <view 
            class="day-item" 
            v-for="(day, index) in weekDays" 
            :key="index"
            :class="{ active: formData.days.includes(index + 1) }"
            @click="toggleDay(index + 1)"
          >
            {{ day }}
          </view>
        </view>
      </view>
    </view>

    <view class="submit-btn-container">
      <button class="submit-btn" @click="handleSubmit">保存</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'

const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

const formData = ref({
  courseName: '',
  startTime: '',
  endTime: '',
  location: '',
  days: []
})

const onStartTimeChange = (e) => {
  formData.value.startTime = e.detail.value
}

const onEndTimeChange = (e) => {
  formData.value.endTime = e.detail.value
}

const toggleDay = (day) => {
  const index = formData.value.days.indexOf(day)
  if (index > -1) {
    formData.value.days.splice(index, 1)
  } else {
    formData.value.days.push(day)
  }
}

const handleSubmit = () => {
  if (!formData.value.courseName) {
    showError('请输入课程名称')
    return
  }
  if (!formData.value.startTime || !formData.value.endTime) {
    showError('请选择上课时间')
    return
  }
  if (!formData.value.location) {
    showError('请输入上课地点')
    return
  }
  if (formData.value.days.length === 0) {
    showError('请至少选择一个上课日期')
    return
  }

  showSuccess('保存成功！')
  setTimeout(() => {
    uni.navigateBack()
  }, 1500)
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
  padding: 60rpx 40rpx 40rpx;
  color: #fff;
  
  .title {
    font-size: 48rpx;
    font-weight: bold;
  }
}

.form-container {
  padding: 40rpx;
}

.form-item {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .label {
    display: block;
    font-size: 30rpx;
    font-weight: 500;
    color: #333;
    margin-bottom: 20rpx;
  }
  
  .input {
    width: 100%;
    padding: 20rpx;
    border: 2rpx solid #e0e0e0;
    border-radius: 8rpx;
    font-size: 28rpx;
    color: #333;
  }
  
  .time-row {
    display: flex;
    align-items: center;
    gap: 20rpx;
    
    .time-picker {
      flex: 1;
      padding: 20rpx;
      border: 2rpx solid #e0e0e0;
      border-radius: 8rpx;
      font-size: 28rpx;
      color: #333;
    }
    
    .separator {
      font-size: 28rpx;
      color: #999;
    }
  }
  
  .days-selector {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
    
    .day-item {
      padding: 16rpx 32rpx;
      border: 2rpx solid #e0e0e0;
      border-radius: 50rpx;
      font-size: 28rpx;
      color: #666;
      background: #fff;
      
      &.active {
        border-color: #FF6B6B;
        background: #FFF5F5;
        color: #FF6B6B;
      }
    }
  }
}

.submit-btn-container {
  padding: 0 40rpx 40rpx;
  
  .submit-btn {
    width: 100%;
    height: 88rpx;
    background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
    color: #fff;
    border: none;
    border-radius: 44rpx;
    font-size: 32rpx;
    font-weight: bold;
  }
}
</style>

