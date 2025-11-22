<template>
  <view class="container">
    <!-- 用户信息 -->
    <view class="user-section">
      <image class="user-avatar" :src="userInfo.avatar" mode="aspectFill"></image>
      <text class="user-name">{{ userInfo.name || '未登录' }}</text>
      <text class="user-desc" v-if="userInfo.desc">{{ userInfo.desc }}</text>
      <button class="edit-btn" @click="handleEditProfile">编辑资料</button>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-section">
      <view class="menu-item" @click="goToPage('/pages/questionnaire/questionnaire')">
        <text class="menu-icon">📋</text>
        <text class="menu-label">我的问卷</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @click="goToPage('/pages/schedule/schedule')">
        <text class="menu-icon">📅</text>
        <text class="menu-label">课程表/日程表</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @click="goToMyMatches">
        <text class="menu-icon">💫</text>
        <text class="menu-label">我的匹配</text>
        <text class="menu-badge" v-if="matchCount > 0">{{ matchCount }}</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @click="goToMyPartners">
        <text class="menu-icon">👥</text>
        <text class="menu-label">我的饭搭子</text>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <!-- 其他功能 -->
    <view class="menu-section">
      <view class="menu-item" @click="handleSettings">
        <text class="menu-icon">⚙️</text>
        <text class="menu-label">设置</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @click="handleFeedback">
        <text class="menu-icon">💬</text>
        <text class="menu-label">意见反馈</text>
        <text class="menu-arrow">></text>
      </view>
      <view class="menu-item" @click="goToAdmin" v-if="isAdmin">
        <text class="menu-icon">🔧</text>
        <text class="menu-label">管理后台</text>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-section">
      <button class="logout-btn" @click="handleLogout">退出登录</button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUserInfo, clearAuth } from '@/utils/storage'
import { showModal } from '@/utils/common'

const userInfo = ref({
  name: '',
  avatar: '/static/default-avatar.jpg',
  desc: ''
})
const matchCount = ref(0)
const isAdmin = ref(false)

onMounted(() => {
  loadUserInfo()
  checkAdmin()
})

const loadUserInfo = () => {
  const savedUserInfo = getUserInfo()
  if (savedUserInfo) {
    userInfo.value = {
      ...savedUserInfo,
      avatar: savedUserInfo.avatar || '/static/default-avatar.jpg'
    }
  }
  
  // 检查匹配数量
  const matchInfo = uni.getStorageSync('matchInfo')
  matchCount.value = matchInfo ? 1 : 0
}

const checkAdmin = () => {
  const userInfo = getUserInfo()
  isAdmin.value = userInfo?.role === 'admin'
}

const handleEditProfile = () => {
  uni.navigateTo({
    url: '/pages/profile/edit'
  })
}

const goToPage = (url) => {
  uni.navigateTo({ url })
}

const goToMyMatches = () => {
  const matchInfo = uni.getStorageSync('matchInfo')
  if (matchInfo) {
    uni.navigateTo({
      url: '/pages/match-success/match-success'
    })
  } else {
    uni.showToast({
      title: '暂无匹配记录',
      icon: 'none'
    })
  }
}

const goToMyPartners = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}

const handleSettings = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}

const handleFeedback = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}

const goToAdmin = () => {
  uni.navigateTo({
    url: '/pages/admin/login'
  })
}

const handleLogout = () => {
  uni.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        clearAuth()
        uni.reLaunch({
          url: '/pages/index/index'
        })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
}

.user-section {
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
  padding: 60rpx 40rpx 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #fff;
  
  .user-avatar {
    width: 160rpx;
    height: 160rpx;
    border-radius: 50%;
    border: 4rpx solid rgba(255, 255, 255, 0.3);
    margin-bottom: 24rpx;
    background: #fff;
  }
  
  .user-name {
    font-size: 40rpx;
    font-weight: bold;
    margin-bottom: 12rpx;
  }
  
  .user-desc {
    font-size: 26rpx;
    opacity: 0.9;
    margin-bottom: 30rpx;
  }
  
  .edit-btn {
    padding: 12rpx 40rpx;
    background: rgba(255, 255, 255, 0.2);
    color: #fff;
    border: 2rpx solid rgba(255, 255, 255, 0.5);
    border-radius: 50rpx;
    font-size: 26rpx;
  }
}

.menu-section {
  background: #fff;
  margin: 20rpx 0;
  padding: 0 30rpx;
  
  .menu-item {
    display: flex;
    align-items: center;
    padding: 30rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
    
    &:last-child {
      border-bottom: none;
    }
    
    .menu-icon {
      font-size: 40rpx;
      margin-right: 24rpx;
    }
    
    .menu-label {
      flex: 1;
      font-size: 30rpx;
      color: #333;
    }
    
    .menu-badge {
      padding: 4rpx 12rpx;
      background: #FF6B6B;
      color: #fff;
      border-radius: 20rpx;
      font-size: 20rpx;
      margin-right: 12rpx;
    }
    
    .menu-arrow {
      font-size: 28rpx;
      color: #ccc;
    }
  }
}

.logout-section {
  padding: 40rpx;
  
  .logout-btn {
    width: 100%;
    height: 80rpx;
    background: #fff;
    color: #FF6B6B;
    border: 2rpx solid #FF6B6B;
    border-radius: 40rpx;
    font-size: 30rpx;
  }
}
</style>

