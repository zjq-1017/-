<template>
  <view class="container">
    <!-- 顶部Banner -->
    <view class="banner">
      <text class="banner-title">🍽️ 饭搭子</text>
      <text class="banner-subtitle">找到你的最佳饭友</text>
    </view>

    <!-- 功能入口 -->
    <view class="function-grid">
      <view class="function-item" @click="goToPage('/pages/questionnaire/questionnaire')">
        <view class="icon">📋</view>
        <text class="label">调查问卷</text>
      </view>
      <view class="function-item" @click="goToPage('/pages/food/food')">
        <view class="icon">🍜</view>
        <text class="label">美食推荐</text>
      </view>
      <view class="function-item" @click="goToPage('/pages/find-partner/find-partner')">
        <view class="icon">👥</view>
        <text class="label">寻找饭搭子</text>
      </view>
      <view class="function-item" @click="goToPage('/pages/match-partner/match-partner')">
        <view class="icon">💫</view>
        <text class="label">匹配饭搭子</text>
      </view>
    </view>

    <!-- 快捷入口 -->
    <view class="quick-actions">
      <view class="action-card" @click="goToPage('/pages/schedule/schedule')">
        <view class="action-icon">📅</view>
        <view class="action-content">
          <text class="action-title">课程表/日程表</text>
          <text class="action-desc">导入课程表，智能匹配时间</text>
        </view>
        <text class="action-arrow">></text>
      </view>
      
      <view class="action-card" @click="goToMatchSuccess" v-if="hasMatch">
        <view class="action-icon">✅</view>
        <view class="action-content">
          <text class="action-title">匹配成功</text>
          <text class="action-desc">查看匹配结果和会面信息</text>
        </view>
        <text class="action-arrow">></text>
      </view>
    </view>

    <!-- 推荐餐厅 -->
    <view class="recommend-section">
      <view class="section-header">
        <text class="section-title">今日推荐</text>
        <text class="section-more" @click="goToPage('/pages/food/food')">更多 ></text>
      </view>
      <scroll-view class="restaurant-scroll" scroll-x>
        <view class="restaurant-item" v-for="item in recommendList" :key="item.id" @click="goToRestaurantDetail(item.id)">
          <image class="restaurant-img" :src="item.image" mode="aspectFill"></image>
          <text class="restaurant-name">{{ item.name }}</text>
          <text class="restaurant-desc">{{ item.description }}</text>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { goToPage } from '@/utils/common'

const hasMatch = ref(false)
const recommendList = ref([])

// 跳转到餐厅详情
const goToRestaurantDetail = (id) => {
  uni.navigateTo({
    url: `/pages/food-detail/food-detail?id=${id}`
  })
}

// 跳转到匹配成功页面
const goToMatchSuccess = () => {
  uni.navigateTo({
    url: '/pages/match-success/match-success'
  })
}

// 加载推荐餐厅
const loadRecommend = async () => {
  try {
    // TODO: 调用API获取推荐餐厅
    // const result = await getRecommendRestaurants()
    // recommendList.value = result.data
    
    // 模拟数据
    recommendList.value = [
      { id: 1, name: '第一食堂', description: '川菜、湘菜', image: '/static/food1.jpg' },
      { id: 2, name: '第二食堂', description: '粤菜、点心', image: '/static/food2.jpg' },
      { id: 3, name: '校园餐厅', description: '家常菜', image: '/static/food3.jpg' }
    ]
  } catch (error) {
    console.error('加载推荐失败:', error)
  }
}

onMounted(() => {
  loadRecommend()
  // 检查是否有匹配成功
  const matchInfo = uni.getStorageSync('matchInfo')
  hasMatch.value = !!matchInfo
})
</script>

<script>
export default {
  onShow() {
    // 每次显示页面时检查匹配状态
    const matchInfo = uni.getStorageSync('matchInfo')
    this.hasMatch = !!matchInfo
  }
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 40rpx;
}

.banner {
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
  padding: 60rpx 40rpx 80rpx;
  color: #fff;
  
  .banner-title {
    display: block;
    font-size: 56rpx;
    font-weight: bold;
    margin-bottom: 20rpx;
  }
  
  .banner-subtitle {
    display: block;
    font-size: 28rpx;
    opacity: 0.9;
  }
}

.function-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
  padding: 40rpx;
  background: #fff;
  margin: -40rpx 40rpx 40rpx;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  
  .function-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20rpx;
    
    .icon {
      font-size: 60rpx;
      margin-bottom: 10rpx;
    }
    
    .label {
      font-size: 24rpx;
      color: #333;
    }
  }
}

.quick-actions {
  padding: 0 40rpx 40rpx;
  
  .action-card {
    display: flex;
    align-items: center;
    background: #fff;
    padding: 30rpx;
    border-radius: 16rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
    
    .action-icon {
      font-size: 48rpx;
      margin-right: 20rpx;
    }
    
    .action-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .action-title {
        font-size: 32rpx;
        font-weight: 500;
        color: #333;
        margin-bottom: 8rpx;
      }
      
      .action-desc {
        font-size: 24rpx;
        color: #999;
      }
    }
    
    .action-arrow {
      font-size: 32rpx;
      color: #ccc;
    }
  }
}

.recommend-section {
  padding: 0 40rpx;
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
    
    .section-title {
      font-size: 36rpx;
      font-weight: bold;
      color: #333;
    }
    
    .section-more {
      font-size: 24rpx;
      color: #999;
    }
  }
  
  .restaurant-scroll {
    white-space: nowrap;
    
    .restaurant-item {
      display: inline-block;
      width: 240rpx;
      margin-right: 20rpx;
      background: #fff;
      border-radius: 12rpx;
      overflow: hidden;
      box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
      
      .restaurant-img {
        width: 100%;
        height: 180rpx;
        background: #f0f0f0;
      }
      
      .restaurant-name {
        display: block;
        font-size: 28rpx;
        font-weight: 500;
        color: #333;
        padding: 16rpx 16rpx 8rpx;
      }
      
      .restaurant-desc {
        display: block;
        font-size: 22rpx;
        color: #999;
        padding: 0 16rpx 16rpx;
      }
    }
  }
}
</style>
