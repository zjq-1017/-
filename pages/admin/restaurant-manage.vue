<template>
  <view class="container">
    <view class="header">
      <text class="title">餐厅管理</text>
      <button class="add-btn" @click="handleAdd">+ 添加餐厅</button>
    </view>

    <!-- 搜索栏 -->
    <view class="search-bar">
      <input 
        class="search-input" 
        v-model="searchKeyword" 
        placeholder="搜索餐厅..."
        @confirm="handleSearch"
      />
    </view>

    <!-- 餐厅列表 -->
    <view class="restaurant-list">
      <view 
        class="restaurant-card" 
        v-for="item in restaurantList" 
        :key="item.id"
      >
        <view class="card-header">
          <text class="restaurant-name">{{ item.name }}</text>
          <text class="restaurant-status" :class="item.status">{{ getStatusText(item.status) }}</text>
        </view>
        
        <view class="card-content">
          <text class="content-item">类型：{{ item.type }}</text>
          <text class="content-item">位置：{{ item.location }}</text>
          <text class="content-item">人均：¥{{ item.price }}</text>
        </view>

        <view class="card-actions">
          <button class="action-btn" @click="handleEdit(item)">编辑</button>
          <button class="action-btn" @click="handleViewDetail(item.id)">详情</button>
          <button 
            class="action-btn danger" 
            @click="handleDelete(item.id)"
            v-if="item.status === 'inactive'"
          >
            删除
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'
// import { getRestaurantList, deleteRestaurant } from '@/api/admin'

const searchKeyword = ref('')
const restaurantList = ref([])

const getStatusText = (status) => {
  const statusMap = {
    active: '已对接',
    pending: '待对接',
    inactive: '未对接'
  }
  return statusMap[status] || '未知'
}

const handleAdd = () => {
  uni.navigateTo({
    url: '/pages/admin/restaurant-edit'
  })
}

const handleSearch = () => {
  loadRestaurants()
}

const handleEdit = (item) => {
  uni.navigateTo({
    url: `/pages/admin/restaurant-edit?id=${item.id}`
  })
}

const handleViewDetail = (id) => {
  uni.navigateTo({
    url: `/pages/food-detail/food-detail?id=${id}`
  })
}

const handleDelete = (id) => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这个餐厅吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          showLoading('删除中...')
          // TODO: 调用API删除餐厅
          // await deleteRestaurant(id)
          
          // 更新本地数据
          restaurantList.value = restaurantList.value.filter(item => item.id !== id)
          
          hideLoading()
          showSuccess('删除成功')
        } catch (error) {
          hideLoading()
          showError('删除失败')
        }
      }
    }
  })
}

const loadRestaurants = async () => {
  try {
    // TODO: 调用API获取餐厅列表
    // const result = await getRestaurantList({ keyword: searchKeyword.value })
    // restaurantList.value = result.data
    
    // 模拟数据
    restaurantList.value = [
      {
        id: 1,
        name: '第一食堂',
        type: '食堂',
        location: '学校东区',
        price: 15,
        status: 'active'
      },
      {
        id: 2,
        name: '第二食堂',
        type: '食堂',
        location: '学校西区',
        price: 18,
        status: 'active'
      },
      {
        id: 3,
        name: '新餐厅',
        type: '中餐',
        location: '学校南门',
        price: 25,
        status: 'pending'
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

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60rpx 40rpx 30rpx;
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .title {
    font-size: 48rpx;
    font-weight: bold;
  }
  
  .add-btn {
    padding: 12rpx 24rpx;
    background: rgba(255, 255, 255, 0.2);
    color: #fff;
    border: 2rpx solid rgba(255, 255, 255, 0.5);
    border-radius: 50rpx;
    font-size: 26rpx;
  }
}

.search-bar {
  padding: 20rpx 30rpx;
  background: #fff;
  
  .search-input {
    width: 100%;
    height: 64rpx;
    padding: 0 24rpx;
    background: #f5f5f5;
    border-radius: 32rpx;
    font-size: 28rpx;
  }
}

.restaurant-list {
  padding: 20rpx 30rpx;
}

.restaurant-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
    padding-bottom: 20rpx;
    border-bottom: 1rpx solid #f0f0f0;
    
    .restaurant-name {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
    
    .restaurant-status {
      padding: 8rpx 16rpx;
      border-radius: 20rpx;
      font-size: 22rpx;
      
      &.active {
        background: #E8F5E9;
        color: #4CAF50;
      }
      
      &.pending {
        background: #FFF3E0;
        color: #FF9800;
      }
      
      &.inactive {
        background: #F5F5F5;
        color: #999;
      }
    }
  }
  
  .card-content {
    margin-bottom: 20rpx;
    
    .content-item {
      display: block;
      font-size: 26rpx;
      color: #666;
      margin-bottom: 8rpx;
    }
  }
  
  .card-actions {
    display: flex;
    gap: 16rpx;
    
    .action-btn {
      flex: 1;
      height: 64rpx;
      border-radius: 32rpx;
      font-size: 26rpx;
      background: #f5f5f5;
      color: #333;
      border: none;
      
      &.danger {
        background: #FFEBEE;
        color: #F44336;
      }
    }
  }
}
</style>

