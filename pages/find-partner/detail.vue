<template>
  <view class="container">
    <view class="partner-header">
      <view class="header-decoration">
        <text class="decoration-emoji">✨💕✨</text>
      </view>
      <view class="avatar-wrapper">
        <image class="avatar" :src="partnerInfo.avatar" mode="aspectFill"></image>
        <view class="avatar-ring"></view>
      </view>
      <text class="username">{{ partnerInfo.username }}</text>
      <view class="tags">
        <text class="tag" v-for="tag in partnerInfo.tags" :key="tag">{{ tag }}</text>
      </view>
    </view>

    <view class="content-section">
      <view class="section-header">
        <text class="section-icon">💬</text>
        <text class="section-title">饭搭子说</text>
      </view>
      <text class="content-text">{{ partnerInfo.content }}</text>
    </view>

    <view class="info-section">
      <view class="section-header">
        <text class="section-icon">📋</text>
        <text class="section-title">详细信息</text>
      </view>
      <view class="info-item">
        <view class="info-icon-wrapper">
          <text class="info-icon">🍽️</text>
        </view>
        <text class="info-text">{{ partnerInfo.restaurantName }}</text>
      </view>
      <view class="info-item">
        <view class="info-icon-wrapper">
          <text class="info-icon">🕐</text>
        </view>
        <text class="info-text">{{ partnerInfo.time }}</text>
      </view>
      <view class="info-item">
        <view class="info-icon-wrapper">
          <text class="info-icon">📍</text>
        </view>
        <text class="info-text">{{ partnerInfo.location }}</text>
      </view>
    </view>

    <view class="actions">
      <button class="action-btn" @click="handleJoin">
        <text class="btn-emoji">💕</text>
        <text>加入饭搭子</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showSuccess, showError } from '@/utils/common'

const partnerInfo = ref({
  id: '',
  username: '',
  avatar: '',
  tags: [],
  content: '',
  restaurantName: '',
  time: '',
  location: ''
})

onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const id = currentPage.options.id || ''
  
  // TODO: 加载详情
  partnerInfo.value = {
    id,
    username: '小明',
    avatar: '/static/avatar1.jpg',
    tags: ['川菜爱好者', '学生'],
    content: '想找个人一起去第一食堂吃午饭，一个人吃饭太无聊了~',
    restaurantName: '第一食堂',
    time: '今天 12:00',
    location: '学校东区'
  }
})

const handleJoin = () => {
  showSuccess('加入成功！')
  setTimeout(() => {
    uni.navigateBack()
  }, 1500)
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF5F5 0%, #FFE5E5 50%, #FFF5F5 100%);
  padding-bottom: 40rpx;
}

.partner-header {
  background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 50%, #FF9A9E 100%);
  padding: 60rpx 40rpx 50rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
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
    background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
    animation: rotate 25s linear infinite;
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
        transform: scale(1.15);
      }
    }
  }
  
  .avatar-wrapper {
    position: relative;
    margin-bottom: 24rpx;
    
    .avatar {
      width: 140rpx;
      height: 140rpx;
      border-radius: 50%;
      background: #fff;
      border: 6rpx solid #fff;
      box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.2);
      position: relative;
      z-index: 2;
    }
    
    .avatar-ring {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 160rpx;
      height: 160rpx;
      border-radius: 50%;
      border: 3rpx solid rgba(255, 255, 255, 0.5);
      animation: pulse 2s ease-in-out infinite;
    }
    
    @keyframes pulse {
      0%, 100% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 0.5;
      }
      50% {
        transform: translate(-50%, -50%) scale(1.1);
        opacity: 0.8;
      }
    }
  }
  
  .username {
    font-size: 40rpx;
    font-weight: bold;
    margin-bottom: 20rpx;
    text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
  }
  
  .tags {
    display: flex;
    gap: 12rpx;
    flex-wrap: wrap;
    justify-content: center;
    
    .tag {
      padding: 10rpx 20rpx;
      background: rgba(255, 255, 255, 0.25);
      backdrop-filter: blur(10rpx);
      border-radius: 24rpx;
      font-size: 24rpx;
      border: 1rpx solid rgba(255, 255, 255, 0.3);
      font-weight: 500;
    }
  }
}

.content-section {
  background: #fff;
  margin: 24rpx 30rpx;
  padding: 32rpx;
  border-radius: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 158, 0.15);
  border: 2rpx solid #FFE5E5;
  
  .section-header {
    display: flex;
    align-items: center;
    gap: 12rpx;
    margin-bottom: 24rpx;
    padding-bottom: 20rpx;
    border-bottom: 2rpx dashed #FFE5E5;
    
    .section-icon {
      font-size: 32rpx;
    }
    
    .section-title {
      font-size: 30rpx;
      font-weight: 600;
      color: #FF9A9E;
    }
  }
  
  .content-text {
    font-size: 30rpx;
    color: #666;
    line-height: 1.9;
    padding: 20rpx;
    background: linear-gradient(135deg, #FFFBFB 0%, #FFF5F5 100%);
    border-radius: 16rpx;
    border-left: 4rpx solid #FF9A9E;
  }
}

.info-section {
  background: #fff;
  margin: 0 30rpx 24rpx;
  padding: 32rpx;
  border-radius: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 158, 0.15);
  border: 2rpx solid #FFE5E5;
  
  .section-header {
    display: flex;
    align-items: center;
    gap: 12rpx;
    margin-bottom: 24rpx;
    padding-bottom: 20rpx;
    border-bottom: 2rpx dashed #FFE5E5;
    
    .section-icon {
      font-size: 32rpx;
    }
    
    .section-title {
      font-size: 30rpx;
      font-weight: 600;
      color: #FF9A9E;
    }
  }
  
  .info-item {
    display: flex;
    align-items: center;
    margin-bottom: 24rpx;
    padding: 20rpx;
    background: linear-gradient(135deg, #FFFBFB 0%, #FFF5F5 100%);
    border-radius: 16rpx;
    border-left: 4rpx solid #FF9A9E;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .info-icon-wrapper {
      width: 56rpx;
      height: 56rpx;
      border-radius: 50%;
      background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 20rpx;
      box-shadow: 0 4rpx 12rpx rgba(255, 154, 158, 0.3);
    }
    
    .info-icon {
      font-size: 32rpx;
    }
    
    .info-text {
      font-size: 30rpx;
      color: #333;
      font-weight: 500;
    }
  }
}

.actions {
  padding: 0 30rpx;
  
  .action-btn {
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
    
    .btn-emoji {
      font-size: 36rpx;
    }
    
    &:active {
      transform: scale(0.98);
      box-shadow: 0 4rpx 16rpx rgba(255, 154, 158, 0.3);
    }
  }
}
</style>

