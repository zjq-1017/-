<template>
  <view class="container">
    <view class="login-header">
      <text class="title">管理后台</text>
      <text class="subtitle">管理员登录</text>
    </view>

    <view class="login-form">
      <view class="form-item">
        <text class="label">用户名</text>
        <input 
          class="input" 
          v-model="formData.username" 
          placeholder="请输入用户名"
          type="text"
        />
      </view>

      <view class="form-item">
        <text class="label">密码</text>
        <input 
          class="input" 
          v-model="formData.password" 
          placeholder="请输入密码"
          password
        />
      </view>

      <button class="login-btn" @click="handleLogin" :disabled="loading">
        {{ loading ? '登录中...' : '登录' }}
      </button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'
import { setToken, setUserInfo } from '@/utils/storage'
// import { adminLogin } from '@/api/admin'

const formData = ref({
  username: '',
  password: ''
})
const loading = ref(false)

const handleLogin = async () => {
  if (!formData.value.username) {
    showError('请输入用户名')
    return
  }
  if (!formData.value.password) {
    showError('请输入密码')
    return
  }

  try {
    loading.value = true
    showLoading('登录中...')
    
    // TODO: 调用API登录
    // const result = await adminLogin(formData.value)
    // setToken(result.data.token)
    // setUserInfo({ ...result.data.user, role: 'admin' })
    
    // 模拟登录
    await new Promise(resolve => setTimeout(resolve, 1500))
    setToken('admin-token-' + Date.now())
    setUserInfo({ 
      name: formData.value.username,
      role: 'admin'
    })
    
    hideLoading()
    loading.value = false
    showSuccess('登录成功')
    
    setTimeout(() => {
      uni.reLaunch({
        url: '/pages/admin/dashboard'
      })
    }, 1500)
  } catch (error) {
    hideLoading()
    loading.value = false
    showError('登录失败，请检查用户名和密码')
  }
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 40rpx;
}

.login-header {
  text-align: center;
  margin-bottom: 80rpx;
  color: #fff;
  
  .title {
    display: block;
    font-size: 56rpx;
    font-weight: bold;
    margin-bottom: 20rpx;
  }
  
  .subtitle {
    display: block;
    font-size: 28rpx;
    opacity: 0.9;
  }
}

.login-form {
  background: #fff;
  border-radius: 20rpx;
  padding: 60rpx 40rpx;
  
  .form-item {
    margin-bottom: 40rpx;
    
    .label {
      display: block;
      font-size: 28rpx;
      color: #333;
      margin-bottom: 16rpx;
    }
    
    .input {
      width: 100%;
      height: 88rpx;
      padding: 0 24rpx;
      border: 2rpx solid #e0e0e0;
      border-radius: 8rpx;
      font-size: 28rpx;
      color: #333;
      
      &:focus {
        border-color: #667eea;
      }
    }
  }
  
  .login-btn {
    width: 100%;
    height: 88rpx;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    border: none;
    border-radius: 44rpx;
    font-size: 32rpx;
    font-weight: bold;
    margin-top: 40rpx;
    
    &[disabled] {
      opacity: 0.6;
    }
  }
}
</style>

