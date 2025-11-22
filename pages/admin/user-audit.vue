<template>
  <view class="container">
    <view class="header">
      <text class="title">用户审核</text>
      <text class="subtitle">待审核用户：{{ pendingList.length }}</text>
    </view>

    <!-- 筛选栏 -->
    <view class="filter-bar">
      <view 
        class="filter-item" 
        v-for="item in filterOptions" 
        :key="item.value"
        :class="{ active: currentFilter === item.value }"
        @click="selectFilter(item.value)"
      >
        {{ item.label }}
      </view>
    </view>

    <!-- 用户列表 -->
    <view class="user-list">
      <view 
        class="user-card" 
        v-for="item in filteredList" 
        :key="item.id"
      >
        <view class="user-header">
          <image class="user-avatar" :src="item.avatar" mode="aspectFill"></image>
          <view class="user-info">
            <text class="user-name">{{ item.username }}</text>
            <text class="user-id">ID: {{ item.id }}</text>
            <text class="user-time">申请时间：{{ item.applyTime }}</text>
          </view>
        </view>

        <view class="user-details">
          <view class="detail-item">
            <text class="detail-label">学号：</text>
            <text class="detail-value">{{ item.studentId }}</text>
          </view>
          <view class="detail-item">
            <text class="detail-label">专业：</text>
            <text class="detail-value">{{ item.major }}</text>
          </view>
          <view class="detail-item">
            <text class="detail-label">年级：</text>
            <text class="detail-value">{{ item.grade }}</text>
          </view>
        </view>

        <view class="user-actions">
          <button class="action-btn reject" @click="handleReject(item.id)">拒绝</button>
          <button class="action-btn approve" @click="handleApprove(item.id)">通过</button>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="filteredList.length === 0">
      <text class="empty-text">暂无待审核用户</text>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'
// import { getUserAuditList, approveUser, rejectUser } from '@/api/admin'

const currentFilter = ref('pending')
const pendingList = ref([])

const filterOptions = [
  { label: '待审核', value: 'pending' },
  { label: '已通过', value: 'approved' },
  { label: '已拒绝', value: 'rejected' }
]

const filteredList = computed(() => {
  return pendingList.value.filter(item => item.status === currentFilter.value)
})

const selectFilter = (value) => {
  currentFilter.value = value
}

const handleApprove = async (id) => {
  uni.showModal({
    title: '确认',
    content: '确定要通过该用户的审核吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          showLoading('处理中...')
          // TODO: 调用API通过审核
          // await approveUser(id)
          
          // 更新本地数据
          const index = pendingList.value.findIndex(item => item.id === id)
          if (index > -1) {
            pendingList.value[index].status = 'approved'
          }
          
          hideLoading()
          showSuccess('审核通过')
        } catch (error) {
          hideLoading()
          showError('操作失败')
        }
      }
    }
  })
}

const handleReject = async (id) => {
  uni.showModal({
    title: '确认',
    content: '确定要拒绝该用户的审核吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          showLoading('处理中...')
          // TODO: 调用API拒绝审核
          // await rejectUser(id)
          
          // 更新本地数据
          const index = pendingList.value.findIndex(item => item.id === id)
          if (index > -1) {
            pendingList.value[index].status = 'rejected'
          }
          
          hideLoading()
          showSuccess('已拒绝')
        } catch (error) {
          hideLoading()
          showError('操作失败')
        }
      }
    }
  })
}

const loadUserList = async () => {
  try {
    // TODO: 调用API获取用户审核列表
    // const result = await getUserAuditList()
    // pendingList.value = result.data
    
    // 模拟数据
    pendingList.value = [
      {
        id: 1,
        username: '张三',
        avatar: '/static/avatar1.jpg',
        studentId: '2021001',
        major: '计算机科学',
        grade: '2021级',
        applyTime: '2024-01-15 10:30',
        status: 'pending'
      },
      {
        id: 2,
        username: '李四',
        avatar: '/static/avatar2.jpg',
        studentId: '2021002',
        major: '软件工程',
        grade: '2021级',
        applyTime: '2024-01-15 11:20',
        status: 'pending'
      }
    ]
  } catch (error) {
    console.error('加载用户列表失败:', error)
  }
}

onMounted(() => {
  loadUserList()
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

.filter-bar {
  display: flex;
  padding: 20rpx 30rpx;
  background: #fff;
  border-bottom: 1rpx solid #f0f0f0;
  
  .filter-item {
    flex: 1;
    text-align: center;
    padding: 16rpx;
    font-size: 28rpx;
    color: #666;
    border-bottom: 4rpx solid transparent;
    
    &.active {
      color: #667eea;
      border-bottom-color: #667eea;
    }
  }
}

.user-list {
  padding: 20rpx 30rpx;
}

.user-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .user-header {
    display: flex;
    align-items: center;
    margin-bottom: 24rpx;
    padding-bottom: 24rpx;
    border-bottom: 1rpx solid #f0f0f0;
    
    .user-avatar {
      width: 100rpx;
      height: 100rpx;
      border-radius: 50%;
      background: #f0f0f0;
      margin-right: 24rpx;
    }
    
    .user-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .user-name {
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 8rpx;
      }
      
      .user-id,
      .user-time {
        font-size: 24rpx;
        color: #999;
        margin-bottom: 4rpx;
      }
    }
  }
  
  .user-details {
    margin-bottom: 24rpx;
    
    .detail-item {
      display: flex;
      margin-bottom: 12rpx;
      
      .detail-label {
        font-size: 26rpx;
        color: #666;
        min-width: 120rpx;
      }
      
      .detail-value {
        font-size: 26rpx;
        color: #333;
      }
    }
  }
  
  .user-actions {
    display: flex;
    gap: 20rpx;
    
    .action-btn {
      flex: 1;
      height: 72rpx;
      border-radius: 36rpx;
      font-size: 28rpx;
      border: none;
      
      &.reject {
        background: #fff;
        color: #666;
        border: 2rpx solid #e0e0e0;
      }
      
      &.approve {
        background: #667eea;
        color: #fff;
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

