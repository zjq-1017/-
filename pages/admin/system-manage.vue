<template>
  <view class="container">
    <view class="header">
      <text class="title">系统管理</text>
      <text class="subtitle">处理系统漏洞和问题</text>
    </view>

    <!-- 系统状态 -->
    <view class="status-section">
      <view class="status-card">
        <text class="status-label">系统状态</text>
        <text class="status-value" :class="systemStatus">{{ systemStatus === 'normal' ? '正常' : '异常' }}</text>
      </view>
      <view class="status-card">
        <text class="status-label">待处理问题</text>
        <text class="status-value warning">{{ issueCount }}</text>
      </view>
    </view>

    <!-- 问题列表 -->
    <view class="issue-section">
      <view class="section-header">
        <text class="section-title">问题列表</text>
        <text class="section-filter" @click="showFilter = !showFilter">筛选 ▼</text>
      </view>

      <view class="filter-panel" v-if="showFilter">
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

      <view class="issue-list">
        <view 
          class="issue-card" 
          v-for="item in filteredIssues" 
          :key="item.id"
        >
          <view class="issue-header">
            <text class="issue-title">{{ item.title }}</text>
            <text class="issue-level" :class="item.level">{{ getLevelText(item.level) }}</text>
          </view>
          
          <text class="issue-desc">{{ item.description }}</text>
          
          <view class="issue-meta">
            <text class="meta-item">报告人：{{ item.reporter }}</text>
            <text class="meta-item">时间：{{ item.reportTime }}</text>
          </view>

          <view class="issue-actions">
            <button class="action-btn" @click="handleViewDetail(item)">查看详情</button>
            <button class="action-btn primary" @click="handleResolve(item.id)">标记已处理</button>
          </view>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="filteredIssues.length === 0">
      <text class="empty-text">暂无问题</text>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'
// import { getSystemIssues, resolveIssue } from '@/api/admin'

const systemStatus = ref('normal')
const issueCount = ref(0)
const showFilter = ref(false)
const currentFilter = ref('all')
const issues = ref([])

const filterOptions = [
  { label: '全部', value: 'all' },
  { label: '高危', value: 'high' },
  { label: '中危', value: 'medium' },
  { label: '低危', value: 'low' },
  { label: '已处理', value: 'resolved' }
]

const filteredIssues = computed(() => {
  if (currentFilter.value === 'all') {
    return issues.value
  }
  if (currentFilter.value === 'resolved') {
    return issues.value.filter(item => item.status === 'resolved')
  }
  return issues.value.filter(item => item.level === currentFilter.value && item.status !== 'resolved')
})

const getLevelText = (level) => {
  const levelMap = {
    high: '高危',
    medium: '中危',
    low: '低危'
  }
  return levelMap[level] || '未知'
}

const selectFilter = (value) => {
  currentFilter.value = value
  showFilter.value = false
}

const handleViewDetail = (item) => {
  uni.showModal({
    title: item.title,
    content: item.description + '\n\n报告人：' + item.reporter + '\n时间：' + item.reportTime,
    showCancel: false
  })
}

const handleResolve = async (id) => {
  uni.showModal({
    title: '确认',
    content: '确定要标记为已处理吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          showLoading('处理中...')
          // TODO: 调用API标记问题已处理
          // await resolveIssue(id)
          
          // 更新本地数据
          const index = issues.value.findIndex(item => item.id === id)
          if (index > -1) {
            issues.value[index].status = 'resolved'
            issueCount.value = issues.value.filter(item => item.status !== 'resolved').length
          }
          
          hideLoading()
          showSuccess('已标记为已处理')
        } catch (error) {
          hideLoading()
          showError('操作失败')
        }
      }
    }
  })
}

const loadIssues = async () => {
  try {
    // TODO: 调用API获取系统问题列表
    // const result = await getSystemIssues()
    // issues.value = result.data
    // issueCount.value = issues.value.filter(item => item.status !== 'resolved').length
    
    // 模拟数据
    issues.value = [
      {
        id: 1,
        title: '用户匹配算法性能问题',
        description: '在高峰期匹配速度较慢，需要优化算法',
        level: 'high',
        status: 'pending',
        reporter: '系统监控',
        reportTime: '2024-01-15 10:30'
      },
      {
        id: 2,
        title: '餐厅信息更新延迟',
        description: '部分餐厅信息更新后未及时同步',
        level: 'medium',
        status: 'pending',
        reporter: '管理员',
        reportTime: '2024-01-15 09:20'
      },
      {
        id: 3,
        title: '定位功能偶尔失效',
        description: '部分用户反馈定位功能无法正常使用',
        level: 'low',
        status: 'resolved',
        reporter: '用户反馈',
        reportTime: '2024-01-14 16:45'
      }
    ]
    
    issueCount.value = issues.value.filter(item => item.status !== 'resolved').length
  } catch (error) {
    console.error('加载问题列表失败:', error)
  }
}

onMounted(() => {
  loadIssues()
})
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

.status-section {
  display: flex;
  gap: 20rpx;
  padding: 40rpx;
  
  .status-card {
    flex: 1;
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    text-align: center;
    
    .status-label {
      display: block;
      font-size: 26rpx;
      color: #999;
      margin-bottom: 16rpx;
    }
    
    .status-value {
      display: block;
      font-size: 40rpx;
      font-weight: bold;
      color: #4CAF50;
      
      &.warning {
        color: #FF9800;
      }
    }
  }
}

.issue-section {
  padding: 0 40rpx 40rpx;
  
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
    
    .section-filter {
      font-size: 26rpx;
      color: #667eea;
    }
  }
  
  .filter-panel {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
    margin-bottom: 20rpx;
    padding: 20rpx;
    background: #fff;
    border-radius: 16rpx;
    
    .filter-item {
      padding: 12rpx 24rpx;
      border: 2rpx solid #e0e0e0;
      border-radius: 50rpx;
      font-size: 26rpx;
      color: #666;
      background: #fff;
      
      &.active {
        border-color: #667eea;
        background: #667eea;
        color: #fff;
      }
    }
  }
}

.issue-list {
  .issue-card {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    
    .issue-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16rpx;
      
      .issue-title {
        flex: 1;
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
      }
      
      .issue-level {
        padding: 8rpx 16rpx;
        border-radius: 20rpx;
        font-size: 22rpx;
        
        &.high {
          background: #FFEBEE;
          color: #F44336;
        }
        
        &.medium {
          background: #FFF3E0;
          color: #FF9800;
        }
        
        &.low {
          background: #E8F5E9;
          color: #4CAF50;
        }
      }
    }
    
    .issue-desc {
      display: block;
      font-size: 28rpx;
      color: #666;
      line-height: 1.6;
      margin-bottom: 20rpx;
    }
    
    .issue-meta {
      display: flex;
      flex-direction: column;
      gap: 8rpx;
      margin-bottom: 20rpx;
      padding-top: 20rpx;
      border-top: 1rpx solid #f0f0f0;
      
      .meta-item {
        font-size: 24rpx;
        color: #999;
      }
    }
    
    .issue-actions {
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
        
        &.primary {
          background: #667eea;
          color: #fff;
        }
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

