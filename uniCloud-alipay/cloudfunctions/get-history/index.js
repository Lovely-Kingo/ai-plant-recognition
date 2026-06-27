'use strict'

/**
 * 获取识别历史记录云函数
 * 从 plant_history 表中查询最近的识别记录
 */

exports.main = async (event, context) => {
  const db = uniCloud.database()
  const dbCmd = db.command

  try {
    const res = await db.collection('plant_history')
      .orderBy('createTime', 'desc')
      .limit(50)
      .get()

    return {
      code: 0,
      msg: '获取成功',
      data: res.data || []
    }
  } catch (e) {
    console.error('获取历史记录失败:', e)
    return {
      code: -1,
      msg: '获取历史记录失败',
      data: []
    }
  }
}
