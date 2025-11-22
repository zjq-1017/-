<template>
  <view class="container">
    <view class="header">
      <text class="title">发布寻找饭搭子</text>
    </view>

    <view class="form-container">
      <view class="form-item">
        <text class="label">用餐时间 *</text>
        <picker mode="multiSelector" :range="timeOptions" :value="timeIndex" @change="onTimeChange">
          <view class="picker-view">
            {{ getTimeDisplay() || '请选择时间' }}
          </view>
        </picker>
      </view>

      <view class="form-item">
        <text class="label">目标餐厅 *</text>
        <picker mode="selector" :range="restaurantOptions" :value="restaurantIndex" @change="onRestaurantChange">
          <view class="picker-view">
            {{ restaurantOptions[restaurantIndex] || '请选择餐厅' }}
          </view>
        </picker>
      </view>

      <view class="form-item">
        <text class="label">位置 *</text>
        <input class="input" v-model="formData.location" placeholder="请输入具体位置" />
      </view>

      <view class="form-item">
        <text class="label">内容描述 *</text>
        <textarea 
          class="textarea" 
          v-model="formData.content" 
          placeholder="描述一下你想找什么样的饭搭子..."
          maxlength="200"
        ></textarea>
      </view>
    </view>

    <view class="submit-btn-container">
      <button class="submit-btn" @click="handleSubmit">发布</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'

const timeIndex = ref([0, 0])
const timeOptions = [
  ['今天', '明天', '后天'],
  ['12:00', '13:00', '18:00', '19:00']
]

const restaurantIndex = ref(0)
const restaurantOptions = ['第一食堂', '第二食堂', '校园餐厅']

const formData = ref({
  time: '',
  restaurant: '',
  location: '',
  content: ''
})

const getTimeDisplay = () => {
  if (timeIndex.value[0] === 0 && timeIndex.value[1] === 0) {
    return ''
  }
  const date = timeOptions[0][timeIndex.value[0]]
  const time = timeOptions[1][timeIndex.value[1]]
  return `${date} ${time}`
}

const onTimeChange = (e) => {
  timeIndex.value = e.detail.value
  const date = timeOptions[0][e.detail.value[0]]
  const time = timeOptions[1][e.detail.value[1]]
  formData.value.time = `${date} ${time}`
}

const onRestaurantChange = (e) => {
  restaurantIndex.value = e.detail.value
  formData.value.restaurant = restaurantOptions[e.detail.value]
}

const handleSubmit = async () => {
  if (!formData.value.time) {
    showError('请选择用餐时间')
    return
  }
  if (!formData.value.restaurant) {
    showError('请选择目标餐厅')
    return
  }
  if (!formData.value.location) {
    showError('请输入位置')
    return
  }
  if (!formData.value.content) {
    showError('请输入内容描述')
    return
  }

  try {
    showLoading('发布中...')
    // TODO: 调用API发布
    await new Promise(resolve => setTimeout(resolve, 1000))
    hideLoading()
    showSuccess('发布成功！')
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (error) {
    hideLoading()
    showError('发布失败，请重试')
  }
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
  
  .picker-view,
  .input {
    width: 100%;
    padding: 20rpx;
    border: 2rpx solid #e0e0e0;
    border-radius: 8rpx;
    font-size: 28rpx;
    color: #333;
  }
  
  .textarea {
    width: 100%;
    min-height: 200rpx;
    padding: 20rpx;
    border: 2rpx solid #e0e0e0;
    border-radius: 8rpx;
    font-size: 28rpx;
    color: #333;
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

