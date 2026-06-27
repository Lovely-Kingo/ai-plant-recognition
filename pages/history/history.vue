<template>
  <view class="container">
    <view class="header">
      <text class="header-title">识别历史</text>
      <text class="header-sub" v-if="list.length > 0">共 {{ list.length }} 条记录</text>
    </view>

    <view class="history-list" v-if="list.length > 0">
      <view class="card history-item" v-for="(item, index) in list" :key="index">
        <view class="item-header">
          <text class="item-name">{{ item.plantName }}</text>
          <text class="item-score">{{ (item.score * 100).toFixed(1) }}%</text>
        </view>
        <view class="item-meta">
          <text class="item-time">{{ formatTime(item.createTime) }}</text>
        </view>
      </view>
    </view>

    <view class="empty" v-else>
      <text class="empty-icon">🌱</text>
      <text class="empty-text">还没有识别记录</text>
      <text class="empty-hint">去拍一张植物照片试试吧</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      list: []
    }
  },
  onShow() {
    this.loadHistory()
  },
  methods: {
    async loadHistory() {
      try {
        const res = await uniCloud.callFunction({
          name: 'get-history'
        })
        if (res.result.code === 0) {
          this.list = res.result.data || []
        }
      } catch (e) {
        console.error('加载历史失败:', e)
      }
    },
    formatTime(ts) {
      if (!ts) return ''
      const d = new Date(ts)
      const m = (d.getMonth() + 1).toString().padStart(2, '0')
      const day = d.getDate().toString().padStart(2, '0')
      const h = d.getHours().toString().padStart(2, '0')
      const min = d.getMinutes().toString().padStart(2, '0')
      return m + '-' + day + ' ' + h + ':' + min
    }
  }
}
</script>

<style scoped>
.container { min-height: 100vh; }

.header {
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  padding: 40rpx;
  border-radius: 0 0 30rpx 30rpx;
}
.header-title { font-size: 40rpx; font-weight: bold; color: #fff; display: block; }
.header-sub { font-size: 24rpx; color: rgba(255,255,255,0.8); margin-top: 8rpx; }

.history-list { padding: 20rpx 30rpx; }
.card {
  background: #fff; border-radius: 16rpx;
  padding: 24rpx 30rpx; margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.05);
}
.item-header { display: flex; justify-content: space-between; align-items: center; }
.item-name { font-size: 32rpx; font-weight: bold; color: #4CAF50; }
.item-score { font-size: 28rpx; color: #ff9800; font-weight: bold; }
.item-meta { margin-top: 10rpx; }
.item-time { font-size: 24rpx; color: #999; }

.empty { display: flex; flex-direction: column; align-items: center; padding: 120rpx 0; }
.empty-icon { font-size: 100rpx; margin-bottom: 20rpx; }
.empty-text { font-size: 30rpx; color: #666; margin-bottom: 10rpx; }
.empty-hint { font-size: 26rpx; color: #bbb; }
</style>
