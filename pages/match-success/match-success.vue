<template>
  <view class="container">
    <view class="success-header">
      <view class="success-icon">✅</view>
      <text class="success-title">匹配成功！</text>
      <text class="success-desc">你们已成功匹配为饭搭子</text>
    </view>

    <view class="match-info-card">
      <view class="users-section">
        <view class="user-item">
          <image class="user-avatar" :src="matchInfo.myAvatar" mode="aspectFill"></image>
          <text class="user-name">我</text>
        </view>
        <view class="connect-line">
          <text class="connect-icon">🤝</text>
        </view>
        <view class="user-item">
          <image class="user-avatar" :src="matchInfo.partnerAvatar" mode="aspectFill"></image>
          <text class="user-name">{{ matchInfo.partnerName }}</text>
        </view>
      </view>

      <view class="info-section">
        <view class="info-item">
          <text class="info-icon">🍽️</text>
          <view class="info-content">
            <text class="info-label">餐厅</text>
            <text class="info-value">{{ matchInfo.restaurantName }}</text>
          </view>
        </view>
        <view class="info-item">
          <text class="info-icon">🕐</text>
          <view class="info-content">
            <text class="info-label">时间</text>
            <text class="info-value">{{ matchInfo.matchTime }}</text>
          </view>
        </view>
        <view class="info-item">
          <text class="info-icon">📍</text>
          <view class="info-content">
            <text class="info-label">位置</text>
            <text class="info-value">{{ matchInfo.location }}</text>
          </view>
        </view>
      </view>
    </view>

    <view class="actions-section">
      <button class="action-btn primary" @click="goToLocation">查看会面定位</button>
      <button class="action-btn" @click="handleContact">联系对方</button>
    </view>

    <view class="tips-section">
      <text class="tips-title">温馨提示</text>
      <text class="tips-text">• 请准时到达约定地点</text>
      <text class="tips-text">• 如有变动请及时联系对方</text>
      <text class="tips-text">• 注意个人安全和隐私保护</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
// import { getMatchInfo } from '@/api/match'

const matchInfo = ref({
  partnerName: '',
  partnerAvatar: '',
  myAvatar: '',
  restaurantName: '',
  matchTime: '',
  location: ''
})

onMounted(() => {
  loadMatchInfo()
})

const loadMatchInfo = () => {
  // 从本地存储获取匹配信息
  const savedMatch = uni.getStorageSync('matchInfo')
  if (savedMatch) {
    matchInfo.value = {
      ...savedMatch,
      myAvatar: uni.getStorageSync('userInfo')?.avatar || '/static/default-avatar.jpg'
    }
  } else {
    // TODO: 从API获取匹配信息
    // const result = await getMatchInfo()
    // matchInfo.value = result.data
  }
}

const goToLocation = () => {
  uni.navigateTo({
    url: '/pages/location/location'
  })
}

const handleContact = () => {
  // 可以跳转到聊天页面或显示联系方式
  uni.showModal({
    title: '联系对方',
    content: '功能开发中，请稍候...',
    showCancel: false
  })
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF5F5 0%, #f5f5f5 100%);
  padding: 40rpx;
}

.success-header {
  text-align: center;
  margin-bottom: 40rpx;
  
  .success-icon {
    font-size: 120rpx;
    margin-bottom: 20rpx;
  }
  
  .success-title {
    display: block;
    font-size: 48rpx;
    font-weight: bold;
    color: #FF6B6B;
    margin-bottom: 12rpx;
  }
  
  .success-desc {
    display: block;
    font-size: 28rpx;
    color: #999;
  }
}

.match-info-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  
  .users-section {
    display: flex;
    justify-content: space-around;
    align-items: center;
    margin-bottom: 40rpx;
    padding-bottom: 40rpx;
    border-bottom: 1rpx solid #f0f0f0;
    
    .user-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .user-avatar {
        width: 120rpx;
        height: 120rpx;
        border-radius: 50%;
        background: #f0f0f0;
        margin-bottom: 16rpx;
      }
      
      .user-name {
        font-size: 28rpx;
        color: #333;
        font-weight: 500;
      }
    }
    
    .connect-line {
      .connect-icon {
        font-size: 60rpx;
      }
    }
  }
  
  .info-section {
    .info-item {
      display: flex;
      align-items: center;
      margin-bottom: 30rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .info-icon {
        font-size: 40rpx;
        margin-right: 20rpx;
        width: 60rpx;
        text-align: center;
      }
      
      .info-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        
        .info-label {
          font-size: 24rpx;
          color: #999;
          margin-bottom: 8rpx;
        }
        
        .info-value {
          font-size: 30rpx;
          color: #333;
          font-weight: 500;
        }
      }
    }
  }
}

.actions-section {
  display: flex;
  gap: 20rpx;
  margin-bottom: 40rpx;
  
  .action-btn {
    flex: 1;
    height: 80rpx;
    border-radius: 40rpx;
    font-size: 30rpx;
    border: 2rpx solid #FF6B6B;
    background: #fff;
    color: #FF6B6B;
    
    &.primary {
      background: #FF6B6B;
      color: #fff;
      border: none;
    }
  }
}

.tips-section {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  
  .tips-title {
    display: block;
    font-size: 30rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
  }
  
  .tips-text {
    display: block;
    font-size: 26rpx;
    color: #666;
    line-height: 1.8;
    margin-bottom: 12rpx;
  }
}
</style>

