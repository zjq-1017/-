<template>
  <view class="container">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <input 
        class="search-input" 
        v-model="searchKeyword" 
        placeholder="搜索餐厅或美食..."
        @confirm="handleSearch"
      />
      <text class="search-btn" @click="handleSearch">搜索</text>
    </view>

    <!-- 分类筛选 -->
    <scroll-view class="category-scroll" scroll-x>
      <view 
        class="category-item" 
        v-for="item in categories" 
        :key="item.id"
        :class="{ active: currentCategory === item.id }"
        @click="selectCategory(item.id)"
      >
        {{ item.name }}
      </view>
    </scroll-view>

    <!-- 餐厅列表 -->
    <view class="restaurant-list">
      <view 
        class="restaurant-card" 
        v-for="item in restaurantList" 
        :key="item.id"
        @click="goToDetail(item.id)"
      >
        <image class="restaurant-image" :src="item.image" mode="aspectFill"></image>
        <view class="restaurant-info">
          <view class="restaurant-header">
            <text class="restaurant-name">{{ item.name }}</text>
            <text class="restaurant-type">{{ item.type }}</text>
          </view>
          <text class="restaurant-desc">{{ item.description }}</text>
          <view class="restaurant-footer">
            <view class="restaurant-tags">
              <text class="tag" v-for="tag in item.tags" :key="tag">{{ tag }}</text>
            </view>
            <view class="restaurant-price">
              <text class="price-label">人均：</text>
              <text class="price-value">¥{{ item.price }}</text>
            </view>
          </view>
          <view class="restaurant-location">
            <text class="location-icon">📍</text>
            <text class="location-text">{{ item.location }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="restaurantList.length === 0">
      <text class="empty-text">暂无餐厅数据</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
// import { getRestaurantList } from '@/api/restaurant'

const searchKeyword = ref('')
const currentCategory = ref(0)
const restaurantList = ref([])

const categories = [
  { id: 0, name: '全部' },
  { id: 1, name: '食堂' },
  { id: 2, name: '中餐' },
  { id: 3, name: '西餐' },
  { id: 4, name: '日料' },
  { id: 5, name: '快餐' },
  { id: 6, name: '小吃' }
]

const selectCategory = (id) => {
  currentCategory.value = id
  loadRestaurants()
}

const handleSearch = () => {
  loadRestaurants()
}

const goToDetail = (id) => {
  uni.navigateTo({
    url: `/pages/food-detail/food-detail?id=${id}`
  })
}

const loadRestaurants = async () => {
  try {
    // TODO: 调用API获取餐厅列表
    // const result = await getRestaurantList({
    //   keyword: searchKeyword.value,
    //   category: currentCategory.value
    // })
    // restaurantList.value = result.data
    
    // 模拟数据
    restaurantList.value = [
      {
        id: 1,
        name: '第一食堂',
        type: '食堂',
        description: '提供川菜、湘菜等多种菜品',
        image: '/static/food1.jpg',
        tags: ['川菜', '湘菜', '实惠'],
        price: 15,
        location: '学校东区'
      },
      {
        id: 2,
        name: '第二食堂',
        type: '食堂',
        description: '粤菜、点心、汤品',
        image: '/static/food2.jpg',
        tags: ['粤菜', '点心'],
        price: 18,
        location: '学校西区'
      },
      {
        id: 3,
        name: '校园餐厅',
        type: '中餐',
        description: '家常菜、小炒',
        image: '/static/food3.jpg',
        tags: ['家常菜', '小炒'],
        price: 25,
        location: '学校南门'
      }
    ]
  } catch (error) {
    console.error('加载餐厅列表失败:', error)
  }
}

onMounted(() => {
  loadRestaurants()
})
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
}

.search-bar {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  background: #fff;
  gap: 20rpx;
  
  .search-input {
    flex: 1;
    height: 64rpx;
    padding: 0 24rpx;
    background: #f5f5f5;
    border-radius: 32rpx;
    font-size: 28rpx;
  }
  
  .search-btn {
    padding: 16rpx 32rpx;
    background: #FF6B6B;
    color: #fff;
    border-radius: 32rpx;
    font-size: 28rpx;
  }
}

.category-scroll {
  white-space: nowrap;
  padding: 20rpx 30rpx;
  background: #fff;
  border-bottom: 1rpx solid #f0f0f0;
  
  .category-item {
    display: inline-block;
    padding: 12rpx 32rpx;
    margin-right: 20rpx;
    border-radius: 50rpx;
    font-size: 28rpx;
    color: #666;
    background: #f5f5f5;
    
    &.active {
      background: #FF6B6B;
      color: #fff;
    }
  }
}

.restaurant-list {
  padding: 20rpx 30rpx;
}

.restaurant-card {
  display: flex;
  background: #fff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .restaurant-image {
    width: 200rpx;
    height: 200rpx;
    background: #f0f0f0;
  }
  
  .restaurant-info {
    flex: 1;
    padding: 20rpx;
    display: flex;
    flex-direction: column;
    
    .restaurant-header {
      display: flex;
      align-items: center;
      margin-bottom: 12rpx;
      
      .restaurant-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-right: 16rpx;
      }
      
      .restaurant-type {
        padding: 4rpx 12rpx;
        background: #FFF5F5;
        color: #FF6B6B;
        border-radius: 4rpx;
        font-size: 22rpx;
      }
    }
    
    .restaurant-desc {
      font-size: 24rpx;
      color: #999;
      margin-bottom: 12rpx;
    }
    
    .restaurant-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12rpx;
      
      .restaurant-tags {
        display: flex;
        gap: 8rpx;
        
        .tag {
          padding: 4rpx 12rpx;
          background: #f5f5f5;
          color: #666;
          border-radius: 4rpx;
          font-size: 20rpx;
        }
      }
      
      .restaurant-price {
        .price-label {
          font-size: 24rpx;
          color: #999;
        }
        
        .price-value {
          font-size: 28rpx;
          color: #FF6B6B;
          font-weight: bold;
        }
      }
    }
    
    .restaurant-location {
      display: flex;
      align-items: center;
      
      .location-icon {
        font-size: 24rpx;
        margin-right: 8rpx;
      }
      
      .location-text {
        font-size: 24rpx;
        color: #999;
      }
    }
  }
}

.empty-state {
  padding: 100rpx 0;
  text-align: center;
  
  .empty-text {
    font-size: 28rpx;
    color: #999;
  }
}
</style>

