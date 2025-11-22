<template>
  <view class="container">
    <view class="header">
      <text class="title">课程表/日程表</text>
      <text class="subtitle">导入你的课程表，智能匹配空闲时间</text>
    </view>

    <!-- 导入方式选择 -->
    <view class="import-section">
      <view class="import-card" @click="handleImportFromFile">
        <view class="import-icon">📄</view>
        <view class="import-content">
          <text class="import-title">从文件导入</text>
          <text class="import-desc">支持Excel、CSV格式</text>
        </view>
        <text class="import-arrow">></text>
      </view>

      <view class="import-card" @click="handleManualInput">
        <view class="import-icon">✏️</view>
        <view class="import-content">
          <text class="import-title">手动输入</text>
          <text class="import-desc">手动添加课程安排</text>
        </view>
        <text class="import-arrow">></text>
      </view>

      <view class="import-card" @click="handleImportFromCalendar">
        <view class="import-icon">📅</view>
        <view class="import-content">
          <text class="import-title">从日历导入</text>
          <text class="import-desc">同步系统日历</text>
        </view>
        <text class="import-arrow">></text>
      </view>
    </view>

    <!-- 课程表显示 -->
    <view class="schedule-section" v-if="scheduleList.length > 0">
      <view class="section-header">
        <text class="section-title">我的课程表</text>
        <text class="section-action" @click="handleEdit">编辑</text>
      </view>

      <view class="schedule-list">
        <view class="schedule-item" v-for="item in scheduleList" :key="item.id">
          <view class="schedule-time">
            <text class="time-start">{{ item.startTime }}</text>
            <text class="time-separator">-</text>
            <text class="time-end">{{ item.endTime }}</text>
          </view>
          <view class="schedule-content">
            <text class="schedule-name">{{ item.courseName }}</text>
            <text class="schedule-location">{{ item.location }}</text>
          </view>
          <view class="schedule-days">
            <text class="day-tag" v-for="day in item.days" :key="day">{{ getDayName(day) }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 空闲时间分析 -->
    <view class="free-time-section" v-if="freeTimeList.length > 0">
      <text class="section-title">推荐用餐时间</text>
      <view class="free-time-list">
        <view class="free-time-item" v-for="item in freeTimeList" :key="item.id">
          <text class="free-time-text">{{ item.time }}</text>
          <text class="free-time-desc">{{ item.desc }}</text>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="scheduleList.length === 0">
      <text class="empty-icon">📅</text>
      <text class="empty-text">还没有导入课程表</text>
      <text class="empty-desc">导入课程表后，系统会智能分析你的空闲时间</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'
// import { getSchedule, importSchedule } from '@/api/schedule'

const scheduleList = ref([])
const freeTimeList = ref([])

const dayNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

const getDayName = (day) => {
  return dayNames[day - 1] || ''
}

const handleImportFromFile = () => {
  uni.chooseMessageFile({
    count: 1,
    type: 'file',
    success: (res) => {
      const file = res.tempFiles[0]
      if (file.name.endsWith('.xlsx') || file.name.endsWith('.csv')) {
        showLoading('导入中...')
        // TODO: 上传文件并解析
        setTimeout(() => {
          hideLoading()
          showSuccess('导入成功')
          loadSchedule()
        }, 2000)
      } else {
        showError('请选择Excel或CSV文件')
      }
    }
  })
}

const handleManualInput = () => {
  uni.navigateTo({
    url: '/pages/schedule/edit'
  })
}

const handleImportFromCalendar = () => {
  uni.showModal({
    title: '提示',
    content: '此功能需要授权访问日历，是否授权？',
    success: (res) => {
      if (res.confirm) {
        // TODO: 请求日历权限并导入
        showSuccess('导入成功')
        loadSchedule()
      }
    }
  })
}

const handleEdit = () => {
  uni.navigateTo({
    url: '/pages/schedule/edit'
  })
}

const loadSchedule = async () => {
  try {
    // TODO: 调用API获取课程表
    // const result = await getSchedule()
    // scheduleList.value = result.data
    // analyzeFreeTime()
    
    // 模拟数据
    scheduleList.value = [
      {
        id: 1,
        courseName: '高等数学',
        startTime: '08:00',
        endTime: '09:40',
        location: '教学楼A101',
        days: [1, 3, 5]
      },
      {
        id: 2,
        courseName: '大学英语',
        startTime: '10:00',
        endTime: '11:40',
        location: '教学楼B201',
        days: [2, 4]
      },
      {
        id: 3,
        courseName: '计算机基础',
        startTime: '14:00',
        endTime: '15:40',
        location: '实验楼C301',
        days: [1, 3]
      }
    ]
    
    analyzeFreeTime()
  } catch (error) {
    console.error('加载课程表失败:', error)
  }
}

const analyzeFreeTime = () => {
  // 分析空闲时间
  freeTimeList.value = [
    { id: 1, time: '12:00-13:00', desc: '午餐时间（周一、周三、周五）' },
    { id: 2, time: '18:00-19:00', desc: '晚餐时间（每天）' }
  ]
}

onMounted(() => {
  loadSchedule()
})
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 40rpx;
}

.header {
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
  padding: 60rpx 40rpx 40rpx;
  color: #fff;
  
  .title {
    display: block;
    font-size: 48rpx;
    font-weight: bold;
    margin-bottom: 16rpx;
  }
  
  .subtitle {
    display: block;
    font-size: 26rpx;
    opacity: 0.9;
  }
}

.import-section {
  padding: 40rpx;
}

.import-card {
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  
  .import-icon {
    font-size: 48rpx;
    margin-right: 20rpx;
  }
  
  .import-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    
    .import-title {
      font-size: 32rpx;
      font-weight: 500;
      color: #333;
      margin-bottom: 8rpx;
    }
    
    .import-desc {
      font-size: 24rpx;
      color: #999;
    }
  }
  
  .import-arrow {
    font-size: 32rpx;
    color: #ccc;
  }
}

.schedule-section,
.free-time-section {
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
    
    .section-action {
      font-size: 28rpx;
      color: #FF6B6B;
    }
  }
}

.schedule-list {
  .schedule-item {
    background: #fff;
    border-radius: 16rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    
    .schedule-time {
      display: flex;
      align-items: center;
      margin-bottom: 16rpx;
      
      .time-start,
      .time-end {
        font-size: 28rpx;
        color: #333;
        font-weight: 500;
      }
      
      .time-separator {
        margin: 0 12rpx;
        color: #999;
      }
    }
    
    .schedule-content {
      margin-bottom: 16rpx;
      
      .schedule-name {
        display: block;
        font-size: 32rpx;
        font-weight: bold;
        color: #333;
        margin-bottom: 8rpx;
      }
      
      .schedule-location {
        font-size: 26rpx;
        color: #999;
      }
    }
    
    .schedule-days {
      display: flex;
      gap: 12rpx;
      
      .day-tag {
        padding: 8rpx 16rpx;
        background: #FFF5F5;
        color: #FF6B6B;
        border-radius: 20rpx;
        font-size: 22rpx;
      }
    }
  }
}

.free-time-list {
  .free-time-item {
    background: #fff;
    border-radius: 16rpx;
    padding: 24rpx 30rpx;
    margin-bottom: 16rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    .free-time-text {
      font-size: 30rpx;
      font-weight: 500;
      color: #333;
    }
    
    .free-time-desc {
      font-size: 24rpx;
      color: #999;
    }
  }
}

.empty-state {
  padding: 100rpx 40rpx;
  text-align: center;
  
  .empty-icon {
    display: block;
    font-size: 120rpx;
    margin-bottom: 30rpx;
  }
  
  .empty-text {
    display: block;
    font-size: 32rpx;
    color: #333;
    margin-bottom: 16rpx;
  }
  
  .empty-desc {
    display: block;
    font-size: 26rpx;
    color: #999;
    line-height: 1.6;
  }
}
</style>

