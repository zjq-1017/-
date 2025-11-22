<template>
  <view class="container">
    <view class="restaurant-header">
      <image class="header-image" :src="restaurantInfo.image" mode="aspectFill"></image>
      <view class="header-overlay">
        <text class="restaurant-name">{{ restaurantInfo.name }}</text>
        <text class="restaurant-type">{{ restaurantInfo.type }}</text>
      </view>
    </view>

    <view class="content">
      <view class="info-section">
        <view class="info-item">
          <text class="info-label">📍 位置</text>
          <text class="info-value">{{ restaurantInfo.location }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">💰 人均消费</text>
          <text class="info-value">¥{{ restaurantInfo.price }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">🕐 营业时间</text>
          <text class="info-value">{{ restaurantInfo.openTime }}</text>
        </view>
      </view>

      <view class="section">
        <text class="section-title">餐厅介绍</text>
        <text class="section-content">{{ restaurantInfo.description }}</text>
      </view>

      <view class="section">
        <text class="section-title">特色菜品</text>
        <view class="dish-list">
          <view class="dish-item" v-for="dish in restaurantInfo.dishes" :key="dish.id">
            <text class="dish-name">{{ dish.name }}</text>
            <text class="dish-price">¥{{ dish.price }}</text>
          </view>
        </view>
      </view>

      <view class="section">
        <text class="section-title">标签</text>
        <view class="tags">
          <text class="tag" v-for="tag in restaurantInfo.tags" :key="tag">{{ tag }}</text>
        </view>
      </view>
    </view>

    <view class="footer-actions">
      <button class="action-btn primary" @click="handleMatch">匹配饭搭子</button>
      <button class="action-btn" @click="handleShare">分享餐厅</button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
// import { getRestaurantDetail } from '@/api/restaurant'

const restaurantId = ref('')
const restaurantInfo = ref({
  id: '',
  name: '',
  type: '',
  description: '',
  image: '',
  location: '',
  price: 0,
  openTime: '',
  tags: [],
  dishes: []
})

onMounted(() => {
  // 获取路由参数
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  restaurantId.value = currentPage.options.id || ''
  
  loadDetail()
})

const loadDetail = async () => {
  try {
    // TODO: 调用API获取餐厅详情
    // const result = await getRestaurantDetail(restaurantId.value)
    // restaurantInfo.value = result.data
    
    // 模拟数据
    restaurantInfo.value = {
      id: restaurantId.value,
      name: '第一食堂',
      type: '食堂',
      description: '第一食堂是学校最大的食堂，提供川菜、湘菜等多种菜品，价格实惠，深受学生喜爱。',
      image: '/static/food1.jpg',
      location: '学校东区',
      price: 15,
      openTime: '06:30 - 21:00',
      tags: ['川菜', '湘菜', '实惠', '学生食堂'],
      dishes: [
        { id: 1, name: '宫保鸡丁', price: 12 },
        { id: 2, name: '麻婆豆腐', price: 10 },
        { id: 3, name: '回锅肉', price: 15 },
        { id: 4, name: '水煮鱼', price: 18 }
      ]
    }
  } catch (error) {
    console.error('加载餐厅详情失败:', error)
  }
}

const handleMatch = () => {
  uni.navigateTo({
    url: `/pages/match-partner/match-partner?restaurantId=${restaurantId.value}`
  })
}

const handleShare = () => {
  uni.showShareMenu({
    withShareTicket: true
  })
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 120rpx;
}

.restaurant-header {
  position: relative;
  width: 100%;
  height: 400rpx;
  
  .header-image {
    width: 100%;
    height: 100%;
  }
  
  .header-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 40rpx;
    background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
    color: #fff;
    
    .restaurant-name {
      display: block;
      font-size: 48rpx;
      font-weight: bold;
      margin-bottom: 12rpx;
    }
    
    .restaurant-type {
      display: block;
      font-size: 28rpx;
      opacity: 0.9;
    }
  }
}

.content {
  padding: 30rpx;
}

.info-section {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .info-item {
    display: flex;
    align-items: center;
    margin-bottom: 20rpx;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .info-label {
      font-size: 28rpx;
      color: #666;
      margin-right: 20rpx;
      min-width: 160rpx;
    }
    
    .info-value {
      font-size: 28rpx;
      color: #333;
      font-weight: 500;
    }
  }
}

.section {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .section-title {
    display: block;
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
  }
  
  .section-content {
    font-size: 28rpx;
    color: #666;
    line-height: 1.8;
  }
  
  .dish-list {
    .dish-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20rpx 0;
      border-bottom: 1rpx solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
      
      .dish-name {
        font-size: 28rpx;
        color: #333;
      }
      
      .dish-price {
        font-size: 28rpx;
        color: #FF6B6B;
        font-weight: bold;
      }
    }
  }
  
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
    
    .tag {
      padding: 12rpx 24rpx;
      background: #FFF5F5;
      color: #FF6B6B;
      border-radius: 50rpx;
      font-size: 24rpx;
    }
  }
}

.footer-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 20rpx;
  padding: 20rpx 30rpx;
  background: #fff;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
  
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
</style>

