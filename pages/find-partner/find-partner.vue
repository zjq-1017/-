<template>
  <view class="container">
    <!-- 顶部装饰 -->
    <view class="top-decoration">
      <text class="decoration-emoji">🍽️✨</text>
    </view>
    
    <!-- 发布按钮 -->
    <view class="publish-btn-container">
      <button class="publish-btn" @click="goToPublish">
        <text class="btn-emoji">✨</text>
        <text>发布寻找饭搭子</text>
      </button>
    </view>

    <!-- 筛选栏 -->
    <view class="filter-bar">
      <picker mode="selector" :range="timeOptions" :value="timeIndex" @change="onTimeChange">
        <view class="filter-item">
          <text class="filter-icon">🕐</text>
          <text>{{ timeOptions[timeIndex] }}</text>
          <text class="arrow">▼</text>
        </view>
      </picker>
      <picker mode="selector" :range="locationOptions" :value="locationIndex" @change="onLocationChange">
        <view class="filter-item">
          <text class="filter-icon">📍</text>
          <text>{{ locationOptions[locationIndex] }}</text>
          <text class="arrow">▼</text>
        </view>
      </picker>
    </view>

    <!-- 饭搭子列表 -->
    <view class="partner-list">
      <view 
        class="partner-card" 
        v-for="item in partnerList" 
        :key="item.id"
        @click="goToDetail(item.id)"
      >
        <view class="card-header">
          <view class="user-info">
            <image class="avatar" :src="item.avatar" mode="aspectFill"></image>
            <view class="user-details">
              <text class="username">{{ item.username }}</text>
              <text class="user-tags">
                <text class="tag" v-for="tag in item.tags" :key="tag">{{ tag }}</text>
              </text>
            </view>
          </view>
          <text class="time-badge">{{ item.time }}</text>
        </view>
        
        <view class="card-content">
          <text class="content-text">{{ item.content }}</text>
        </view>
        
        <view class="card-footer">
          <view class="restaurant-info">
            <text class="restaurant-icon">🍽️</text>
            <text class="restaurant-name">{{ item.restaurantName }}</text>
          </view>
          <view class="location-info">
            <text class="location-icon">📍</text>
            <text class="location-text">{{ item.location }}</text>
          </view>
        </view>
        
        <view class="card-actions">
          <view class="action-left">
            <text class="action-emoji">👥</text>
            <text class="action-text">已有 {{ item.joinCount }} 人感兴趣</text>
          </view>
          <button class="join-btn" @click.stop="handleJoin(item.id)">
            <text class="join-emoji">💕</text>
            <text>加入</text>
          </button>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="partnerList.length === 0">
      <text class="empty-emoji">🍽️😊</text>
      <text class="empty-text">暂无饭搭子信息</text>
      <text class="empty-hint">快来发布第一个吧~</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showSuccess, showError } from '@/utils/common'
// import { getPartnerList, joinPartner } from '@/api/partner'

const timeIndex = ref(0)
const locationIndex = ref(0)
const partnerList = ref([])

const timeOptions = ['全部时间', '早餐', '午餐', '晚餐', '夜宵']
const locationOptions = ['全部位置', '第一食堂', '第二食堂', '校园餐厅', '校外']

const onTimeChange = (e) => {
  timeIndex.value = e.detail.value
  loadPartners()
}

const onLocationChange = (e) => {
  locationIndex.value = e.detail.value
  loadPartners()
}

const goToPublish = () => {
  uni.navigateTo({
    url: '/pages/find-partner/publish'
  })
}

const goToDetail = (id) => {
  uni.navigateTo({
    url: `/pages/find-partner/detail?id=${id}`
  })
}

const handleJoin = async (id) => {
  try {
    // TODO: 调用API加入饭搭子
    // await joinPartner(id)
    showSuccess('加入成功！')
    loadPartners()
  } catch (error) {
    showError('加入失败，请重试')
  }
}

const loadPartners = async () => {
  try {
    // TODO: 调用API获取饭搭子列表
    // const result = await getPartnerList({
    //   time: timeIndex.value,
    //   location: locationIndex.value
    // })
    // partnerList.value = result.data
    
    // 模拟数据
    partnerList.value = [
      {
        id: 1,
        username: '小明',
        avatar: '/static/avatar1.jpg',
        tags: ['川菜爱好者', '学生'],
        time: '今天 12:00',
        content: '想找个人一起去第一食堂吃午饭，一个人吃饭太无聊了~',
        restaurantName: '第一食堂',
        location: '学校东区',
        joinCount: 3
      },
      {
        id: 2,
        username: '小红',
        avatar: '/static/avatar2.jpg',
        tags: ['美食探索', '研究生'],
        time: '今天 18:00',
        content: '晚上想去校园餐厅试试新菜品，有一起的吗？',
        restaurantName: '校园餐厅',
        location: '学校南门',
        joinCount: 5
      }
    ]
  } catch (error) {
    console.error('加载饭搭子列表失败:', error)
  }
}

onMounted(() => {
  loadPartners()
})
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF5F5 0%, #FFE5E5 50%, #FFF5F5 100%);
  padding-bottom: 40rpx;
  position: relative;
}

.top-decoration {
  text-align: center;
  padding: 30rpx 0 10rpx;
  
  .decoration-emoji {
    font-size: 60rpx;
    animation: bounce 2s infinite;
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10rpx);
  }
}

.publish-btn-container {
  padding: 20rpx 30rpx;
  
  .publish-btn {
    width: 100%;
    height: 88rpx;
    background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 50%, #FECFEF 100%);
    color: #fff;
    border: none;
    border-radius: 44rpx;
    font-size: 32rpx;
    font-weight: bold;
    box-shadow: 0 8rpx 20rpx rgba(255, 154, 158, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10rpx;
    transition: all 0.3s;
    
    .btn-emoji {
      font-size: 36rpx;
    }
    
    &:active {
      transform: scale(0.98);
      box-shadow: 0 4rpx 12rpx rgba(255, 154, 158, 0.3);
    }
  }
}

.filter-bar {
  display: flex;
  gap: 20rpx;
  padding: 20rpx 30rpx;
  background: transparent;
  
  .filter-item {
    flex: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18rpx 24rpx;
    background: #fff;
    border-radius: 24rpx;
    font-size: 26rpx;
    color: #333;
    box-shadow: 0 4rpx 12rpx rgba(255, 154, 158, 0.15);
    
    .filter-icon {
      font-size: 28rpx;
      margin-right: 8rpx;
    }
    
    .arrow {
      font-size: 20rpx;
      color: #FF9A9E;
    }
  }
}

.partner-list {
  padding: 20rpx 30rpx;
}

.partner-card {
  background: #fff;
  border-radius: 28rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(255, 154, 158, 0.2);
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
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24rpx;
    
    .user-info {
      display: flex;
      align-items: center;
      
      .avatar {
        width: 88rpx;
        height: 88rpx;
        border-radius: 50%;
        background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%);
        margin-right: 20rpx;
        border: 4rpx solid #fff;
        box-shadow: 0 4rpx 12rpx rgba(255, 154, 158, 0.3);
      }
      
      .user-details {
        display: flex;
        flex-direction: column;
        
        .username {
          font-size: 32rpx;
          font-weight: bold;
          color: #333;
          margin-bottom: 10rpx;
        }
        
        .user-tags {
          display: flex;
          gap: 10rpx;
          
          .tag {
            padding: 6rpx 16rpx;
            background: linear-gradient(135deg, #FFF5F5 0%, #FFE5E5 100%);
            color: #FF9A9E;
            border-radius: 20rpx;
            font-size: 22rpx;
            border: 1rpx solid #FFE5E5;
          }
        }
      }
    }
    
    .time-badge {
      padding: 10rpx 20rpx;
      background: linear-gradient(135deg, #FFF5F5 0%, #FFE5E5 100%);
      color: #FF9A9E;
      border-radius: 24rpx;
      font-size: 24rpx;
      font-weight: 500;
    }
  }
  
  .card-content {
    margin-bottom: 24rpx;
    padding: 20rpx;
    background: linear-gradient(135deg, #FFFBFB 0%, #FFF5F5 100%);
    border-radius: 16rpx;
    border-left: 4rpx solid #FF9A9E;
    
    .content-text {
      font-size: 28rpx;
      color: #666;
      line-height: 1.8;
    }
  }
  
  .card-footer {
    display: flex;
    flex-direction: column;
    gap: 14rpx;
    margin-bottom: 24rpx;
    padding-top: 24rpx;
    border-top: 2rpx dashed #FFE5E5;
    
    .restaurant-info,
    .location-info {
      display: flex;
      align-items: center;
      font-size: 28rpx;
      color: #666;
      
      .restaurant-icon,
      .location-icon {
        margin-right: 12rpx;
        font-size: 32rpx;
      }
    }
  }
  
  .card-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 24rpx;
    border-top: 2rpx dashed #FFE5E5;
    
    .action-left {
      display: flex;
      align-items: center;
      gap: 8rpx;
      
      .action-emoji {
        font-size: 28rpx;
      }
      
      .action-text {
        font-size: 26rpx;
        color: #999;
      }
    }
    
    .join-btn {
      padding: 14rpx 36rpx;
      background: linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%);
      color: #fff;
      border: none;
      border-radius: 50rpx;
      font-size: 28rpx;
      font-weight: bold;
      box-shadow: 0 4rpx 12rpx rgba(255, 154, 158, 0.4);
      display: flex;
      align-items: center;
      gap: 6rpx;
      
      .join-emoji {
        font-size: 28rpx;
      }
      
      &:active {
        transform: scale(0.95);
      }
    }
  }
}

.empty-state {
  padding: 120rpx 0;
  text-align: center;
  
  .empty-emoji {
    display: block;
    font-size: 120rpx;
    margin-bottom: 30rpx;
    animation: float 3s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0) rotate(0deg);
    }
    50% {
      transform: translateY(-20rpx) rotate(5deg);
    }
  }
  
  .empty-text {
    display: block;
    font-size: 32rpx;
    color: #FF9A9E;
    font-weight: 500;
    margin-bottom: 16rpx;
  }
  
  .empty-hint {
    display: block;
    font-size: 26rpx;
    color: #999;
  }
}
</style>

