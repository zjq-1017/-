<template>
  <view class="container">
    <view class="header">
      <view class="header-decoration">
        <text class="decoration-emoji">✨🍽️✨</text>
      </view>
      <text class="title">智能匹配饭搭子</text>
      <text class="subtitle">根据你的偏好和时间智能匹配 💕</text>
    </view>

    <!-- 匹配条件设置 -->
    <view class="match-settings">
      <view class="setting-item">
        <view class="setting-label-wrapper">
          <text class="setting-icon">🍽️</text>
          <text class="setting-label">目标餐厅</text>
        </view>
        <picker mode="selector" :range="restaurantOptions" :value="restaurantIndex" @change="onRestaurantChange">
          <view class="picker-view">
            <text class="picker-emoji">📍</text>
            <text>{{ restaurantOptions[restaurantIndex] || '请选择餐厅' }}</text>
          </view>
        </picker>
      </view>

      <view class="setting-item">
        <view class="setting-label-wrapper">
          <text class="setting-icon">🕐</text>
          <text class="setting-label">用餐时间</text>
        </view>
        <picker mode="multiSelector" :range="timeMultiOptions" :value="timeMultiIndex" @change="onTimeMultiChange">
          <view class="picker-view">
            <text class="picker-emoji">⏰</text>
            <text>{{ getTimeDisplay() }}</text>
          </view>
        </picker>
      </view>

      <view class="setting-item">
        <view class="setting-label-wrapper">
          <text class="setting-icon">💫</text>
          <text class="setting-label">匹配偏好</text>
        </view>
        <view class="preference-options">
          <view 
            class="preference-item" 
            v-for="item in preferenceOptions" 
            :key="item.value"
            :class="{ active: formData.preference.includes(item.value) }"
            @click="togglePreference(item.value)"
          >
            <text class="preference-emoji" v-if="item.value === 'sameMajor'">🎓</text>
            <text class="preference-emoji" v-if="item.value === 'sameGrade'">📚</text>
            <text class="preference-emoji" v-if="item.value === 'sameTaste'">🍜</text>
            <text class="preference-emoji" v-if="item.value === 'any'">✨</text>
            <text>{{ item.label }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 开始匹配按钮 -->
    <view class="match-btn-container">
      <button class="match-btn" @click="handleStartMatch" :disabled="matching">
        <text class="match-emoji" v-if="!matching">💕</text>
        <text class="match-emoji" v-else>⏳</text>
        <text>{{ matching ? '匹配中...' : '开始匹配' }}</text>
      </button>
    </view>

    <!-- 匹配结果 -->
    <view class="match-result" v-if="matchResult">
      <view class="result-header">
        <text class="result-emoji">🎉✨🎉</text>
        <text class="result-title">匹配成功！</text>
        <text class="result-desc">为你找到了合适的饭搭子 💕</text>
      </view>
      
      <view class="matched-user">
        <image class="matched-avatar" :src="matchResult.avatar" mode="aspectFill"></image>
        <text class="matched-name">{{ matchResult.username }}</text>
        <view class="matched-tags">
          <text class="tag" v-for="tag in matchResult.tags" :key="tag">{{ tag }}</text>
        </view>
      </view>

      <view class="match-info">
        <view class="info-row">
          <text class="info-label">餐厅：</text>
          <text class="info-value">{{ matchResult.restaurantName }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">时间：</text>
          <text class="info-value">{{ matchResult.matchTime }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">位置：</text>
          <text class="info-value">{{ matchResult.location }}</text>
        </view>
      </view>

      <view class="result-actions">
        <button class="action-btn cancel" @click="handleCancel">取消匹配</button>
        <button class="action-btn confirm" @click="handleConfirm">确认匹配</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'
// import { startMatch, confirmMatch } from '@/api/match'

const restaurantIndex = ref(0)
const restaurantOptions = ['第一食堂', '第二食堂', '校园餐厅']
const timeMultiIndex = ref([0, 0])
const timeMultiOptions = [
  ['今天', '明天', '后天'],
  ['12:00', '13:00', '18:00', '19:00']
]

const formData = ref({
  restaurantId: '',
  time: '',
  preference: []
})

const matching = ref(false)
const matchResult = ref(null)

const preferenceOptions = [
  { label: '同专业', value: 'sameMajor' },
  { label: '同年级', value: 'sameGrade' },
  { label: '同口味', value: 'sameTaste' },
  { label: '不限', value: 'any' }
]

const onRestaurantChange = (e) => {
  restaurantIndex.value = e.detail.value
  formData.value.restaurantId = restaurantOptions[e.detail.value]
}

const onTimeMultiChange = (e) => {
  timeMultiIndex.value = e.detail.value
  const date = timeMultiOptions[0][e.detail.value[0]]
  const time = timeMultiOptions[1][e.detail.value[1]]
  formData.value.time = `${date} ${time}`
}

const getTimeDisplay = () => {
  if (timeMultiIndex.value[0] === 0 && timeMultiIndex.value[1] === 0) {
    return '请选择时间'
  }
  const date = timeMultiOptions[0][timeMultiIndex.value[0]]
  const time = timeMultiOptions[1][timeMultiIndex.value[1]]
  return `${date} ${time}`
}

const togglePreference = (value) => {
  const index = formData.value.preference.indexOf(value)
  if (index > -1) {
    formData.value.preference.splice(index, 1)
  } else {
    formData.value.preference.push(value)
  }
}

const handleStartMatch = async () => {
  if (!formData.value.restaurantId) {
    showError('请选择目标餐厅')
    return
  }
  if (!formData.value.time) {
    showError('请选择用餐时间')
    return
  }

  try {
    matching.value = true
    showLoading('匹配中...')
    
    // TODO: 调用API开始匹配
    // const result = await startMatch(formData.value)
    // matchResult.value = result.data
    
    // 模拟匹配
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    matchResult.value = {
      id: 1,
      username: '小明',
      avatar: '/static/avatar1.jpg',
      tags: ['川菜爱好者', '学生'],
      restaurantName: formData.value.restaurantId,
      matchTime: formData.value.time,
      location: '学校东区'
    }
    
    hideLoading()
    matching.value = false
  } catch (error) {
    hideLoading()
    matching.value = false
    showError('匹配失败，请重试')
  }
}

const handleCancel = () => {
  matchResult.value = null
}

const handleConfirm = async () => {
  try {
    showLoading('确认中...')
    
    // TODO: 调用API确认匹配
    // await confirmMatch(matchResult.value.id)
    
    // 保存匹配信息
    uni.setStorageSync('matchInfo', matchResult.value)
    
    hideLoading()
    showSuccess('匹配成功！')
    
    setTimeout(() => {
      uni.navigateTo({
        url: '/pages/match-success/match-success'
      })
    }, 1500)
  } catch (error) {
    hideLoading()
    showError('确认失败，请重试')
  }
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF5F5 0%, #FFE5E5 50%, #FFF5F5 100%);
  padding-bottom: 40rpx;
}

.header {
  background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 50%, #FF9A9E 100%);
  padding: 60rpx 40rpx 50rpx;
  color: #fff;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -10%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    animation: rotate 20s linear infinite;
  }
  
  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  .header-decoration {
    text-align: center;
    margin-bottom: 20rpx;
    
    .decoration-emoji {
      font-size: 50rpx;
      animation: sparkle 2s ease-in-out infinite;
    }
    
    @keyframes sparkle {
      0%, 100% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        opacity: 0.7;
        transform: scale(1.1);
      }
    }
  }
  
  .title {
    display: block;
    font-size: 52rpx;
    font-weight: bold;
    margin-bottom: 16rpx;
    text-align: center;
    text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
  }
  
  .subtitle {
    display: block;
    font-size: 28rpx;
    opacity: 0.95;
    text-align: center;
  }
}

.match-settings {
  padding: 40rpx;
}

.setting-item {
  background: #fff;
  border-radius: 28rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 158, 0.15);
  border: 2rpx solid #FFE5E5;
  
  .setting-label-wrapper {
    display: flex;
    align-items: center;
    gap: 12rpx;
    margin-bottom: 24rpx;
    
    .setting-icon {
      font-size: 36rpx;
    }
    
    .setting-label {
      font-size: 32rpx;
      font-weight: 600;
      color: #333;
    }
  }
  
  .picker-view {
    padding: 24rpx;
    border: 2rpx solid #FFE5E5;
    border-radius: 20rpx;
    font-size: 28rpx;
    color: #333;
    background: linear-gradient(135deg, #FFFBFB 0%, #FFF5F5 100%);
    display: flex;
    align-items: center;
    gap: 12rpx;
    
    .picker-emoji {
      font-size: 28rpx;
    }
  }
  
  .preference-options {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
    
    .preference-item {
      padding: 18rpx 32rpx;
      border: 2rpx solid #FFE5E5;
      border-radius: 50rpx;
      font-size: 28rpx;
      color: #666;
      background: #fff;
      display: flex;
      align-items: center;
      gap: 8rpx;
      transition: all 0.3s;
      
      .preference-emoji {
        font-size: 28rpx;
      }
      
      &.active {
        border-color: #FF9A9E;
        background: linear-gradient(135deg, #FFF5F5 0%, #FFE5E5 100%);
        color: #FF9A9E;
        font-weight: 600;
        box-shadow: 0 4rpx 12rpx rgba(255, 154, 158, 0.3);
        transform: scale(1.05);
      }
    }
  }
}

.match-btn-container {
  padding: 0 40rpx 40rpx;
  
  .match-btn {
    width: 100%;
    height: 96rpx;
    background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 50%, #FF9A9E 100%);
    color: #fff;
    border: none;
    border-radius: 48rpx;
    font-size: 34rpx;
    font-weight: bold;
    box-shadow: 0 8rpx 24rpx rgba(255, 154, 158, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12rpx;
    transition: all 0.3s;
    
    .match-emoji {
      font-size: 36rpx;
    }
    
    &[disabled] {
      opacity: 0.7;
    }
    
    &:active:not([disabled]) {
      transform: scale(0.98);
      box-shadow: 0 4rpx 16rpx rgba(255, 154, 158, 0.3);
    }
  }
}

.match-result {
  margin: 0 40rpx;
  background: #fff;
  border-radius: 28rpx;
  padding: 40rpx;
  box-shadow: 0 8rpx 32rpx rgba(255, 154, 158, 0.25);
  border: 2rpx solid #FFE5E5;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6rpx;
    background: linear-gradient(90deg, #FF9A9E 0%, #FECFEF 50%, #FF9A9E 100%);
  }
  
  .result-header {
    text-align: center;
    margin-bottom: 40rpx;
    
    .result-emoji {
      display: block;
      font-size: 60rpx;
      margin-bottom: 20rpx;
      animation: celebrate 1s ease-in-out infinite;
    }
    
    @keyframes celebrate {
      0%, 100% {
        transform: scale(1) rotate(0deg);
      }
      25% {
        transform: scale(1.1) rotate(-5deg);
      }
      75% {
        transform: scale(1.1) rotate(5deg);
      }
    }
    
    .result-title {
      display: block;
      font-size: 44rpx;
      font-weight: bold;
      color: #FF9A9E;
      margin-bottom: 16rpx;
    }
    
    .result-desc {
      display: block;
      font-size: 28rpx;
      color: #999;
    }
  }
  
  .matched-user {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 40rpx;
    padding: 30rpx;
    background: linear-gradient(135deg, #FFFBFB 0%, #FFF5F5 100%);
    border-radius: 24rpx;
    border: 2rpx dashed #FFE5E5;
    
    .matched-avatar {
      width: 140rpx;
      height: 140rpx;
      border-radius: 50%;
      background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%);
      margin-bottom: 24rpx;
      border: 6rpx solid #fff;
      box-shadow: 0 8rpx 20rpx rgba(255, 154, 158, 0.3);
    }
    
    .matched-name {
      font-size: 38rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 20rpx;
    }
    
    .matched-tags {
      display: flex;
      gap: 12rpx;
      flex-wrap: wrap;
      justify-content: center;
      
      .tag {
        padding: 10rpx 20rpx;
        background: linear-gradient(135deg, #FFF5F5 0%, #FFE5E5 100%);
        color: #FF9A9E;
        border-radius: 24rpx;
        font-size: 24rpx;
        border: 1rpx solid #FFE5E5;
        font-weight: 500;
      }
    }
  }
  
  .match-info {
    margin-bottom: 40rpx;
    
    .info-row {
      display: flex;
      margin-bottom: 20rpx;
      
      .info-label {
        font-size: 28rpx;
        color: #666;
        min-width: 120rpx;
      }
      
      .info-value {
        font-size: 28rpx;
        color: #333;
        font-weight: 500;
      }
    }
  }
  
  .result-actions {
    display: flex;
    gap: 20rpx;
    
    .action-btn {
      flex: 1;
      height: 88rpx;
      border-radius: 44rpx;
      font-size: 32rpx;
      font-weight: 600;
      transition: all 0.3s;
      
      &.cancel {
        background: #fff;
        color: #666;
        border: 2rpx solid #FFE5E5;
        box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
        
        &:active {
          transform: scale(0.98);
          background: #FFF5F5;
        }
      }
      
      &.confirm {
        background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%);
        color: #fff;
        border: none;
        box-shadow: 0 6rpx 20rpx rgba(255, 154, 158, 0.4);
        
        &:active {
          transform: scale(0.98);
          box-shadow: 0 4rpx 16rpx rgba(255, 154, 158, 0.3);
        }
      }
    }
  }
}
</style>

