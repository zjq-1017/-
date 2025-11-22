<template>
  <view class="container">
    <view class="header">
      <text class="title">编辑资料</text>
    </view>

    <view class="form-container">
      <view class="avatar-section">
        <image class="avatar" :src="formData.avatar" mode="aspectFill"></image>
        <text class="change-avatar" @click="handleChangeAvatar">更换头像</text>
      </view>

      <view class="form-item">
        <text class="label">昵称</text>
        <input class="input" v-model="formData.name" placeholder="请输入昵称" />
      </view>

      <view class="form-item">
        <text class="label">个人简介</text>
        <textarea 
          class="textarea" 
          v-model="formData.desc" 
          placeholder="介绍一下自己..."
          maxlength="100"
        ></textarea>
      </view>
    </view>

    <view class="submit-btn-container">
      <button class="submit-btn" @click="handleSubmit">保存</button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUserInfo, setUserInfo } from '@/utils/storage'
import { showSuccess, showError } from '@/utils/common'

const formData = ref({
  name: '',
  avatar: '/static/default-avatar.jpg',
  desc: ''
})

onMounted(() => {
  const userInfo = getUserInfo()
  if (userInfo) {
    formData.value = {
      name: userInfo.name || '',
      avatar: userInfo.avatar || '/static/default-avatar.jpg',
      desc: userInfo.desc || ''
    }
  }
})

const handleChangeAvatar = () => {
  uni.chooseImage({
    count: 1,
    success: (res) => {
      formData.value.avatar = res.tempFilePaths[0]
    }
  })
}

const handleSubmit = () => {
  if (!formData.value.name) {
    showError('请输入昵称')
    return
  }

  setUserInfo(formData.value)
  showSuccess('保存成功！')
  setTimeout(() => {
    uni.navigateBack()
  }, 1500)
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
  padding: 60rpx 40rpx 40rpx;
  color: #fff;
  
  .title {
    font-size: 48rpx;
    font-weight: bold;
  }
}

.form-container {
  padding: 40rpx;
}

.avatar-section {
  background: #fff;
  border-radius: 16rpx;
  padding: 40rpx;
  margin-bottom: 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .avatar {
    width: 160rpx;
    height: 160rpx;
    border-radius: 50%;
    background: #f0f0f0;
    margin-bottom: 20rpx;
  }
  
  .change-avatar {
    font-size: 28rpx;
    color: #FF6B6B;
  }
}

.form-item {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  
  .label {
    display: block;
    font-size: 30rpx;
    font-weight: 500;
    color: #333;
    margin-bottom: 20rpx;
  }
  
  .input {
    width: 100%;
    padding: 20rpx;
    border: 2rpx solid #e0e0e0;
    border-radius: 8rpx;
    font-size: 28rpx;
    color: #333;
  }
  
  .textarea {
    width: 100%;
    min-height: 150rpx;
    padding: 20rpx;
    border: 2rpx solid #e0e0e0;
    border-radius: 8rpx;
    font-size: 28rpx;
    color: #333;
  }
}

.submit-btn-container {
  padding: 0 40rpx 40rpx;
  
  .submit-btn {
    width: 100%;
    height: 88rpx;
    background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
    color: #fff;
    border: none;
    border-radius: 44rpx;
    font-size: 32rpx;
    font-weight: bold;
  }
}
</style>

