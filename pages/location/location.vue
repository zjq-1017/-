<template>
  <view class="container">
    <map
      class="map"
      :latitude="latitude"
      :longitude="longitude"
      :markers="markers"
      :show-location="true"
      :enable-zoom="true"
      @tap="handleMapTap"
    ></map>

    <view class="location-info">
      <view class="info-header">
        <text class="info-title">会面地点</text>
        <text class="distance">{{ distance }}</text>
      </view>
      <text class="location-name">{{ locationName }}</text>
      <text class="location-address">{{ locationAddress }}</text>
    </view>

    <view class="actions">
      <button class="action-btn" @click="handleNavigation">导航前往</button>
      <button class="action-btn primary" @click="handleShareLocation">分享位置</button>
    </view>

    <view class="real-time-section">
      <text class="section-title">实时位置</text>
      <view class="location-status">
        <text class="status-text" v-if="partnerLocation">对方已到达附近</text>
        <text class="status-text" v-else>等待对方到达...</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
// import { getLocation, updateLocation, getPartnerLocation } from '@/api/location'

const latitude = ref(39.908823)
const longitude = ref(116.397470)
const distance = ref('距离你 500m')
const locationName = ref('第一食堂')
const locationAddress = ref('学校东区第一食堂门口')
const partnerLocation = ref(false)

const markers = ref([
  {
    id: 1,
    latitude: 39.908823,
    longitude: 116.397470,
    title: '会面地点',
    iconPath: '/static/marker.png',
    width: 30,
    height: 30
  }
])

let locationTimer = null

onMounted(() => {
  getCurrentLocation()
  startLocationUpdate()
  checkPartnerLocation()
})

onUnmounted(() => {
  if (locationTimer) {
    clearInterval(locationTimer)
  }
})

const getCurrentLocation = () => {
  uni.getLocation({
    type: 'gcj02',
    success: (res) => {
      latitude.value = res.latitude
      longitude.value = res.longitude
      
      // 更新我的位置标记
      markers.value.push({
        id: 2,
        latitude: res.latitude,
        longitude: res.longitude,
        title: '我的位置',
        iconPath: '/static/my-location.png',
        width: 30,
        height: 30
      })
    },
    fail: (err) => {
      console.error('获取位置失败:', err)
      uni.showToast({
        title: '获取位置失败',
        icon: 'none'
      })
    }
  })
}

const startLocationUpdate = () => {
  // 每30秒更新一次位置
  locationTimer = setInterval(() => {
    getCurrentLocation()
    // TODO: 上传位置到服务器
    // updateLocation({ latitude, longitude })
  }, 30000)
}

const checkPartnerLocation = async () => {
  try {
    // TODO: 获取对方位置
    // const result = await getPartnerLocation()
    // partnerLocation.value = result.data.isNearby
    
    // 模拟检查
    setTimeout(() => {
      partnerLocation.value = true
    }, 5000)
  } catch (error) {
    console.error('检查对方位置失败:', error)
  }
}

const handleMapTap = (e) => {
  console.log('地图点击:', e)
}

const handleNavigation = () => {
  uni.openLocation({
    latitude: latitude.value,
    longitude: longitude.value,
    name: locationName.value,
    address: locationAddress.value,
    success: () => {
      console.log('打开导航成功')
    }
  })
}

const handleShareLocation = () => {
  uni.showShareMenu({
    withShareTicket: true,
    success: () => {
      uni.showToast({
        title: '位置已分享',
        icon: 'success'
      })
    }
  })
}
</script>

<style lang="scss" scoped>
.container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
}

.map {
  flex: 1;
  width: 100%;
}

.location-info {
  background: #fff;
  padding: 30rpx;
  border-top: 1rpx solid #f0f0f0;
  
  .info-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16rpx;
    
    .info-title {
      font-size: 32rpx;
      font-weight: bold;
      color: #333;
    }
    
    .distance {
      font-size: 26rpx;
      color: #FF6B6B;
    }
  }
  
  .location-name {
    display: block;
    font-size: 30rpx;
    color: #333;
    margin-bottom: 8rpx;
  }
  
  .location-address {
    display: block;
    font-size: 26rpx;
    color: #999;
  }
}

.actions {
  display: flex;
  gap: 20rpx;
  padding: 20rpx 30rpx;
  background: #fff;
  border-top: 1rpx solid #f0f0f0;
  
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

.real-time-section {
  padding: 20rpx 30rpx;
  background: #fff;
  border-top: 1rpx solid #f0f0f0;
  
  .section-title {
    display: block;
    font-size: 28rpx;
    color: #666;
    margin-bottom: 12rpx;
  }
  
  .location-status {
    .status-text {
      font-size: 26rpx;
      color: #FF6B6B;
    }
  }
}
</style>

