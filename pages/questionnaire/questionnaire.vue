<template>
  <view class="container">
    <view class="header">
      <text class="title">用户调查问卷</text>
      <text class="subtitle">帮助我们更好地为你推荐</text>
    </view>

    <view class="form-container">
      <view class="form-item">
        <text class="label">1. 你的口味偏好</text>
        <view class="options">
          <view 
            class="option-item" 
            v-for="item in tasteOptions" 
            :key="item.value"
            :class="{ active: formData.taste.includes(item.value) }"
            @click="toggleOption('taste', item.value)"
          >
            {{ item.label }}
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="label">2. 用餐时间偏好</text>
        <view class="options">
          <view 
            class="option-item" 
            v-for="item in timeOptions" 
            :key="item.value"
            :class="{ active: formData.time.includes(item.value) }"
            @click="toggleOption('time', item.value)"
          >
            {{ item.label }}
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="label">3. 预算范围（每餐）</text>
        <picker mode="selector" :range="budgetOptions" :value="budgetIndex" @change="onBudgetChange">
          <view class="picker-view">
            {{ budgetOptions[budgetIndex] || '请选择' }}
          </view>
        </picker>
      </view>

      <view class="form-item">
        <text class="label">4. 是否愿意尝试新餐厅</text>
        <view class="options">
          <view 
            class="option-item" 
            v-for="item in tryNewOptions" 
            :key="item.value"
            :class="{ active: formData.tryNew === item.value }"
            @click="formData.tryNew = item.value"
          >
            {{ item.label }}
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="label">5. 其他备注</text>
        <textarea 
          class="textarea" 
          v-model="formData.remark" 
          placeholder="请输入你的其他需求或备注..."
          maxlength="200"
        ></textarea>
      </view>
    </view>

    <view class="submit-btn-container">
      <button class="submit-btn" @click="handleSubmit">提交问卷</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { showLoading, hideLoading, showSuccess, showError } from '@/utils/common'
// import { submitQuestionnaire } from '@/api/questionnaire'

const formData = ref({
  taste: [],
  time: [],
  budget: '',
  tryNew: '',
  remark: ''
})

const budgetIndex = ref(0)
const budgetOptions = ['10-20元', '20-30元', '30-50元', '50元以上']

const tasteOptions = [
  { label: '川菜', value: 'sichuan' },
  { label: '粤菜', value: 'cantonese' },
  { label: '湘菜', value: 'hunan' },
  { label: '鲁菜', value: 'shandong' },
  { label: '日料', value: 'japanese' },
  { label: '西餐', value: 'western' }
]

const timeOptions = [
  { label: '早餐', value: 'breakfast' },
  { label: '午餐', value: 'lunch' },
  { label: '晚餐', value: 'dinner' },
  { label: '夜宵', value: 'supper' }
]

const tryNewOptions = [
  { label: '非常愿意', value: 'very' },
  { label: '愿意', value: 'yes' },
  { label: '一般', value: 'normal' },
  { label: '不愿意', value: 'no' }
]

const toggleOption = (key, value) => {
  if (key === 'taste' || key === 'time') {
    const index = formData.value[key].indexOf(value)
    if (index > -1) {
      formData.value[key].splice(index, 1)
    } else {
      formData.value[key].push(value)
    }
  }
}

const onBudgetChange = (e) => {
  budgetIndex.value = e.detail.value
  formData.value.budget = budgetOptions[e.detail.value]
}

const handleSubmit = async () => {
  // 验证
  if (formData.value.taste.length === 0) {
    showError('请至少选择一种口味偏好')
    return
  }
  if (formData.value.time.length === 0) {
    showError('请至少选择一个用餐时间')
    return
  }
  if (!formData.value.budget) {
    showError('请选择预算范围')
    return
  }
  if (!formData.value.tryNew) {
    showError('请选择是否愿意尝试新餐厅')
    return
  }

  try {
    showLoading('提交中...')
    
    // TODO: 调用API提交问卷
    // await submitQuestionnaire(formData.value)
    
    // 模拟提交
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    hideLoading()
    showSuccess('提交成功！')
    
    // 保存到本地
    uni.setStorageSync('questionnaire', formData.value)
    
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (error) {
    hideLoading()
    showError('提交失败，请重试')
    console.error(error)
  }
}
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

.form-container {
  padding: 40rpx;
}

.form-item {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  
  .label {
    display: block;
    font-size: 32rpx;
    font-weight: 500;
    color: #333;
    margin-bottom: 24rpx;
  }
  
  .options {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
    
    .option-item {
      padding: 16rpx 32rpx;
      border: 2rpx solid #e0e0e0;
      border-radius: 50rpx;
      font-size: 28rpx;
      color: #666;
      background: #fff;
      
      &.active {
        border-color: #FF6B6B;
        background: #FFF5F5;
        color: #FF6B6B;
      }
    }
  }
  
  .picker-view {
    padding: 20rpx;
    border: 2rpx solid #e0e0e0;
    border-radius: 8rpx;
    font-size: 28rpx;
    color: #333;
  }
  
  .textarea {
    width: 100%;
    min-height: 200rpx;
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
    
    &:active {
      opacity: 0.8;
    }
  }
}
</style>

