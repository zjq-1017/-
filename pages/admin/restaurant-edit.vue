<template>
  <view class="container">
    <view class="header">
      <text class="title">{{ isEdit ? '编辑餐厅' : '添加餐厅' }}</text>
    </view>

    <view class="form-container">
      <view class="form-item">
        <text class="label">餐厅名称 *</text>
        <input class="input" v-model="formData.name" placeholder="请输入餐厅名称" />
      </view>

      <view class="form-item">
        <text class="label">餐厅类型 *</text>
        <picker mode="selector" :range="typeOptions" :value="typeIndex" @change="onTypeChange">
          <view class="picker-view">
            {{ typeOptions[typeIndex] || '请选择类型' }}
          </view>
        </picker>
      </view>

      <view class="form-item">
        <text class="label">位置 *</text>
        <input class="input" v-model="formData.location" placeholder="请输入位置" />
      </view>

      <view class="form-item">
        <text class="label">人均消费 *</text>
        <input class="input" v-model="formData.price" type="digit" placeholder="请输入人均消费" />
      </view>

      <view class="form-item">
        <text class="label">营业时间</text>
        <input class="input" v-model="formData.openTime" placeholder="例如：06:30 - 21:00" />
      </view>

      <view class="form-item">
        <text class="label">餐厅描述</text>
        <textarea 
          class="textarea" 
          v-model="formData.description" 
          placeholder="请输入餐厅描述..."
          maxlength="200"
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
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'

const isEdit = ref(false)
const typeIndex = ref(0)
const typeOptions = ['食堂', '中餐', '西餐', '日料', '快餐', '小吃']

const formData = ref({
  name: '',
  type: '',
  location: '',
  price: '',
  openTime: '',
  description: ''
})

onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const id = currentPage.options.id
  
  if (id) {
    isEdit.value = true
    // TODO: 加载餐厅信息
  }
})

const onTypeChange = (e) => {
  typeIndex.value = e.detail.value
  formData.value.type = typeOptions[e.detail.value]
}

const handleSubmit = () => {
  if (!formData.value.name) {
    showError('请输入餐厅名称')
    return
  }
  if (!formData.value.type) {
    showError('请选择餐厅类型')
    return
  }
  if (!formData.value.location) {
    showError('请输入位置')
    return
  }
  if (!formData.value.price) {
    showError('请输入人均消费')
    return
  }

  try {
    showLoading('保存中...')
    // TODO: 调用API保存
    setTimeout(() => {
      hideLoading()
      showSuccess('保存成功！')
      setTimeout(() => {
        uni.navigateBack()
      }, 1500)
    }, 1000)
  } catch (error) {
    hideLoading()
    showError('保存失败，请重试')
  }
}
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
    font-size: 48rpx;
    font-weight: bold;
  }
}

.form-container {
  padding: 40rpx;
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
  
  .input,
  .picker-view {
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
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    border: none;
    border-radius: 44rpx;
    font-size: 32rpx;
    font-weight: bold;
  }
}
</style>

