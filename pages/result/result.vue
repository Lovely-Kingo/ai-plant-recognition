<template>
  <view class="container">
    <view class="image-area">
      <image :src="imagePath" mode="aspectFill" class="result-image" v-if="imagePath"></image>
      <view class="image-placeholder" v-else>
        <text class="placeholder-icon">🌿</text>
        <text>暂无图片</text>
      </view>
    </view>

    <view class="card result-card" v-if="result">
      <text class="card-title">识别结果</text>
      <view class="plant-item" v-for="(item, index) in result.plants" :key="index">
        <view class="plant-header">
          <text class="plant-name">{{ item.name }}</text>
          <text class="plant-score">置信度 {{ (item.score * 100).toFixed(1) }}%</text>
        </view>
        <view class="score-bar">
          <view class="score-fill" :style="{ width: (item.score * 100) + '%' }"></view>
        </view>
        <view class="baike-info" v-if="item.baike">
          <text class="baike-text">{{ item.baike.description || '暂无百科信息' }}</text>
          <image
            v-if="item.baike.image_url"
            :src="item.baike.image_url"
            mode="widthFix"
            class="baike-image"
            @tap="previewImage(item.baike.image_url)"
          ></image>
        </view>
      </view>
    </view>

    <view class="card empty-card" v-else>
      <text class="empty-icon">🔍</text>
      <text class="empty-text">暂无识别结果</text>
    </view>

    <view class="action-buttons">
      <button class="btn-primary" @tap="goBack">继续识别</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      result: null,
      imagePath: ''
    }
  },
  onLoad() {
    const app = getApp()
    this.result = app.globalData.recognizeResult
    this.imagePath = app.globalData.recognizeImage
  },
  methods: {
    goBack() {
      uni.navigateBack()
    },
    previewImage(url) {
      uni.previewImage({ urls: [url] })
    }
  }
}
</script>

<style scoped>
.container { min-height: 100vh; padding-bottom: 40rpx; }

.image-area { width: 100%; height: 500rpx; overflow: hidden; }
.result-image { width: 100%; height: 100%; }
.image-placeholder {
  width: 100%; height: 100%;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  background: #f0f0f0; color: #999;
}
.placeholder-icon { font-size: 80rpx; margin-bottom: 10rpx; }

.card {
  background: #fff; border-radius: 16rpx;
  padding: 30rpx; margin: 20rpx 30rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.05);
}
.card-title { font-size: 32rpx; font-weight: bold; color: #333; display: block; margin-bottom: 24rpx; }

.plant-item { padding: 20rpx 0; border-bottom: 1rpx solid #f0f0f0; }
.plant-item:last-child { border-bottom: none; }

.plant-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12rpx; }
.plant-name { font-size: 32rpx; font-weight: bold; color: #4CAF50; }
.plant-score { font-size: 26rpx; color: #ff9800; font-weight: 500; }

.score-bar { height: 12rpx; background: #f0f0f0; border-radius: 6rpx; overflow: hidden; margin-bottom: 16rpx; }
.score-fill { height: 100%; background: linear-gradient(90deg, #4CAF50, #8BC34A); border-radius: 6rpx; }

.baike-info { background: #f9f9f9; border-radius: 12rpx; padding: 20rpx; }
.baike-text { font-size: 26rpx; color: #666; line-height: 1.6; display: block; }
.baike-image { width: 100%; border-radius: 8rpx; margin-top: 16rpx; }

.empty-card { text-align: center; padding: 60rpx; }
.empty-icon { font-size: 80rpx; display: block; margin-bottom: 20rpx; }
.empty-text { color: #999; font-size: 28rpx; }

.action-buttons { padding: 20rpx 30rpx; }
.btn-primary {
  background: linear-gradient(135deg, #4CAF50, #66BB6A);
  color: #fff; border: none;
  border-radius: 50rpx;
  padding: 24rpx 0;
  font-size: 32rpx; font-weight: 500;
}
.btn-primary::after { border: none; }
</style>
