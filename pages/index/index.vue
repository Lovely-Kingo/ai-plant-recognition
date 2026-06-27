<template>
  <view class="container">
    <!-- 顶部渐变背景区 -->
    <view class="header">
      <!-- 用户信息卡片（显示学号姓名）-->
      <view class="user-card">
        <view class="user-avatar">
          <text class="avatar-text">{{ userInfo.name ? userInfo.name.charAt(0) : '?' }}</text>
        </view>
        <view class="user-info">
          <text class="user-name">{{ userInfo.name }}</text>
          <view class="user-meta">
            <text class="meta-tag">学号: {{ userInfo.studentId }}</text>
            <text class="meta-tag">{{ userInfo.className }}</text>
          </view>
        </view>
      </view>
      <view class="header-title">
        <text class="title-main">AI 植物识别</text>
        <text class="title-sub">拍照即可识别万种植物</text>
      </view>
    </view>

    <!-- 拍照区域 -->
    <view class="action-area">
      <view class="camera-btn" @tap="chooseImage('camera')">
        <view class="camera-icon-wrap">
          <text class="camera-icon">📷</text>
        </view>
        <text class="camera-btn-text">拍照识别</text>
        <text class="camera-btn-hint">点击拍摄植物照片</text>
      </view>

      <view class="divider">
        <view class="divider-line"></view>
        <text class="divider-text">或</text>
        <view class="divider-line"></view>
      </view>

      <button class="btn-album" @tap="chooseImage('album')">
        <text class="album-icon">🖼️</text>
        <text>从相册选择</text>
      </button>
    </view>

    <!-- 功能介绍 -->
    <view class="card feature-card">
      <text class="card-title">功能特点</text>
      <view class="feature-item">
        <view class="feature-icon">🌿</view>
        <view class="feature-text">
          <text class="feature-name">智能识别</text>
          <text class="feature-desc">基于百度AI视觉，支持万种植物识别</text>
        </view>
      </view>
      <view class="feature-item">
        <view class="feature-icon">📖</view>
        <view class="feature-text">
          <text class="feature-name">百科详情</text>
          <text class="feature-desc">返回植物名称、置信度及百科介绍</text>
        </view>
      </view>
      <view class="feature-item">
        <view class="feature-icon">☁️</view>
        <view class="feature-text">
          <text class="feature-name">云端存储</text>
          <text class="feature-desc">识别记录保存在uniCloud，随时查看</text>
        </view>
      </view>
    </view>

    <!-- 技术架构 -->
    <view class="card tech-card">
      <text class="card-title">技术架构</text>
      <view class="tech-flow">
        <view class="tech-node">
          <text class="tech-node-title">前端</text>
          <text class="tech-node-desc">uniapp+Vue2</text>
        </view>
        <text class="tech-arrow">→</text>
        <view class="tech-node">
          <text class="tech-node-title">云函数</text>
          <text class="tech-node-desc">uniCloud</text>
        </view>
        <text class="tech-arrow">→</text>
        <view class="tech-node">
          <text class="tech-node-title">AI能力</text>
          <text class="tech-node-desc">百度AI视觉</text>
        </view>
      </view>
    </view>

    <view class="footer">
      <text class="footer-text">{{ userInfo.name }} | {{ userInfo.studentId }} | AI植物识别 v1.0</text>
    </view>
  </view>
</template>

<script>
import userInfo from '@/config/user-config.js'
import { imageToBase64 } from '@/utils/image.js'

export default {
  data() {
    return {
      userInfo: userInfo
    }
  },
  methods: {
    chooseImage(sourceType) {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: [sourceType],
        success: async (res) => {
          const tempFilePath = res.tempFilePaths[0]
          try {
            uni.showLoading({ title: '处理图片中...' })
            const base64 = await imageToBase64(tempFilePath)
            uni.showLoading({ title: 'AI识别中...' })
            const cloudRes = await uniCloud.callFunction({
              name: 'plant-recognize',
              data: { image: base64 }
            })
            uni.hideLoading()

            if (cloudRes.result.code === 0) {
              const app = getApp()
              app.globalData.recognizeResult = cloudRes.result.data
              app.globalData.recognizeImage = tempFilePath
              uni.navigateTo({ url: '/pages/result/result' })
            } else {
              uni.showToast({
                title: cloudRes.result.msg || '识别失败',
                icon: 'none',
                duration: 3000
              })
            }
          } catch (e) {
            uni.hideLoading()
            console.error('识别失败:', e)
            uni.showToast({
              title: '识别失败，请检查云函数配置',
              icon: 'none',
              duration: 3000
            })
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.container { min-height: 100vh; padding-bottom: 40rpx; }

.header {
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  padding: 60rpx 40rpx 80rpx;
  border-radius: 0 0 40rpx 40rpx;
}

.user-card {
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.15);
  border-radius: 20rpx;
  padding: 24rpx;
  margin-bottom: 40rpx;
}

.user-avatar {
  width: 90rpx; height: 90rpx;
  border-radius: 50%;
  background: rgba(255,255,255,0.9);
  display: flex; align-items: center; justify-content: center;
  margin-right: 24rpx;
}

.avatar-text { font-size: 40rpx; font-weight: bold; color: #4CAF50; }
.user-info { flex: 1; }
.user-name { font-size: 34rpx; font-weight: bold; color: #fff; display: block; margin-bottom: 8rpx; }
.user-meta { display: flex; flex-wrap: wrap; }
.meta-tag { font-size: 22rpx; color: rgba(255,255,255,0.85); background: rgba(255,255,255,0.15); padding: 4rpx 16rpx; border-radius: 8rpx; margin-right: 12rpx; }

.header-title { text-align: center; }
.title-main { font-size: 48rpx; font-weight: bold; color: #fff; display: block; margin-bottom: 10rpx; }
.title-sub { font-size: 26rpx; color: rgba(255,255,255,0.8); }

.action-area {
  margin: -50rpx 30rpx 0;
  background: #fff;
  border-radius: 24rpx;
  padding: 50rpx 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.08);
  position: relative;
}

.camera-btn { display: flex; flex-direction: column; align-items: center; }
.camera-icon-wrap {
  width: 120rpx; height: 120rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #4CAF50, #66BB6A);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(76,175,80,0.4);
}
.camera-icon { font-size: 56rpx; }
.camera-btn-text { font-size: 32rpx; font-weight: bold; color: #333; margin-bottom: 8rpx; }
.camera-btn-hint { font-size: 24rpx; color: #999; }

.divider { display: flex; align-items: center; margin: 36rpx 0; }
.divider-line { flex: 1; height: 1rpx; background: #eee; }
.divider-text { padding: 0 20rpx; font-size: 24rpx; color: #ccc; }

.btn-album {
  display: flex; align-items: center; justify-content: center;
  background: #f5f6f8; color: #4CAF50;
  border: 2rpx solid #4CAF50;
  border-radius: 50rpx;
  padding: 20rpx 0;
  font-size: 30rpx; font-weight: 500;
}
.btn-album::after { border: none; }
.album-icon { margin-right: 10rpx; font-size: 32rpx; }

.card {
  background: #fff; border-radius: 16rpx;
  padding: 30rpx; margin: 20rpx 30rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.05);
}
.card-title { font-size: 30rpx; font-weight: bold; color: #333; display: block; margin-bottom: 20rpx; }

.feature-item { display: flex; align-items: flex-start; padding: 16rpx 0; }
.feature-icon { font-size: 40rpx; margin-right: 20rpx; width: 60rpx; text-align: center; }
.feature-text { flex: 1; }
.feature-name { font-size: 28rpx; font-weight: 500; color: #333; display: block; margin-bottom: 6rpx; }
.feature-desc { font-size: 24rpx; color: #999; }

.tech-flow { display: flex; align-items: center; justify-content: space-between; padding: 10rpx 0; }
.tech-node { flex: 1; text-align: center; background: #f0f9f0; border-radius: 12rpx; padding: 16rpx 8rpx; }
.tech-node-title { font-size: 26rpx; font-weight: bold; color: #4CAF50; display: block; margin-bottom: 4rpx; }
.tech-node-desc { font-size: 20rpx; color: #666; }
.tech-arrow { font-size: 32rpx; color: #ccc; padding: 0 10rpx; }

.footer { text-align: center; padding: 30rpx; }
.footer-text { font-size: 22rpx; color: #bbb; }
</style>
