<template>
  <view class="container">
    <view class="header">
      <text class="title">管理后台</text>
      <text class="subtitle">欢迎回来，{{ adminName }}</text>
    </view>

    <!-- 统计卡片 -->
    <view class="stats-section">
      <view class="stat-card" @click="goToPage('/pages/admin/user-audit')">
        <text class="stat-value">{{ stats.pendingUsers }}</text>
        <text class="stat-label">待审核用户</text>
      </view>
      <view class="stat-card" @click="goToPage('/pages/admin/restaurant-manage')">
        <text class="stat-value">{{ stats.restaurants }}</text>
        <text class="stat-label">餐厅数量</text>
      </view>
      <view class="stat-card">
        <text class="stat-value">{{ stats.matches }}</text>
        <text class="stat-label">今日匹配</text>
      </view>
      <view class="stat-card">
        <text class="stat-value">{{ stats.activeUsers }}</text>
        <text class="stat-label">活跃用户</text>
      </view>
    </view>

    <!-- 功能菜单 -->
    <view class="menu-section">
      <view class="menu-item" @click="goToPage('/pages/admin/user-audit')">
        <text class="menu-icon">👤</text>
        <view class="menu-content">
          <text class="menu-title">用户审核</text>
          <text class="menu-desc">审核新用户注册申请</text>
        </view>
        <text class="menu-badge" v-if="stats.pendingUsers > 0">{{ stats.pendingUsers }}</text>
        <text class="menu-arrow">></text>
      </view>

      <view class="menu-item" @click="goToPage('/pages/admin/restaurant-manage')">
        <text class="menu-icon">🍽️</text>
        <view class="menu-content">
          <text class="menu-title">餐厅管理</text>
          <text class="menu-desc">管理餐厅信息和对接</text>
        </view>
        <text class="menu-arrow">></text>
      </view>

      <view class="menu-item" @click="goToPage('/pages/admin/system-manage')">
        <text class="menu-icon">🔧</text>
        <view class="menu-content">
          <text class="menu-title">系统管理</text>
          <text class="menu-desc">处理系统漏洞和问题</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUserInfo } from '@/utils/storage'
// import { getAdminStats } from '@/api/admin'

const adminName = ref('管理员')
const stats = ref({
  pendingUsers: 0,
  restaurants: 0,
  matches: 0,
  activeUsers: 0
})

onMounted(() => {
  const userInfo = getUserInfo()
  adminName.value = userInfo?.name || '管理员'
  loadStats()
})

const loadStats = async () => {
  try {
    // TODO: 调用API获取统计数据
    // const result = await getAdminStats()
    // stats.value = result.data
    
    // 模拟数据
    stats.value = {
      pendingUsers: 5,
      restaurants: 12,
      matches: 23,
      activeUsers: 156
    }
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}

const goToPage = (url) => {
  uni.navigateTo({ url })
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60rpx 40rpx 40rpx;
  color: #fff;
  
  .title {
    display: block;
    font-size: 48rpx;
    font-weight: bold;
    margin-bottom: 12rpx;
  }
  
  .subtitle {
    display: block;
    font-size: 26rpx;
    opacity: 0.9;
  }
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  padding: 40rpx;
  
  .stat-card {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    text-align: center;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .stat-value {
      display: block;
      font-size: 48rpx;
      font-weight: bold;
      color: #667eea;
      margin-bottom: 12rpx;
    }
    
    .stat-label {
      display: block;
      font-size: 24rpx;
      color: #999;
    }
  }
}

.menu-section {
  padding: 0 40rpx 40rpx;
  
  .menu-item {
    display: flex;
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .menu-icon {
      font-size: 48rpx;
      margin-right: 24rpx;
    }
    
    .menu-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .menu-title {
        font-size: 32rpx;
        font-weight: 500;
        color: #333;
        margin-bottom: 8rpx;
      }
      
      .menu-desc {
        font-size: 24rpx;
        color: #999;
      }
    }
    
    .menu-badge {
      padding: 8rpx 16rpx;
      background: #FF6B6B;
      color: #fff;
      border-radius: 20rpx;
      font-size: 22rpx;
      margin-right: 12rpx;
    }
    
    .menu-arrow {
      font-size: 28rpx;
      color: #ccc;
    }
  }
}
</style>

