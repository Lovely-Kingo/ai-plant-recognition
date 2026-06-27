'use strict'

/**
 * 植物识别云函数
 * 接收前端传来的图片base64，调用百度AI植物识别API，返回识别结果并存入数据库
 *
 * 使用前请在下方配置百度AI的 API_KEY 和 SECRET_KEY
 * 获取地址：https://console.bce.baidu.com/ai/#/ai/imageclassify/overview/index
 */

// ====== 百度AI配置（请替换为你自己的）======
const BAIDU_API_KEY = 'lwcXRImpoK3aLLwUgsVmLO08'
const BAIDU_SECRET_KEY = 'YYZNPCKMVxPloj2xqEtVxBeqqVFlIFtc'
// ==========================================

// access_token 缓存
let cachedToken = null
let tokenExpireTime = 0

/**
 * 获取百度AI的 access_token
 */
async function getAccessToken() {
  const now = Date.now()
  if (cachedToken && now < tokenExpireTime) {
    return cachedToken
  }

  const tokenUrl = 'https://aip.baidubce.com/oauth/2.0/token'
  const res = await uniCloud.httpclient.request(tokenUrl, {
    method: 'POST',
    data: {
      grant_type: 'client_credentials',
      client_id: BAIDU_API_KEY,
      client_secret: BAIDU_SECRET_KEY
    },
    contentType: 'application/x-www-form-urlencoded',
    dataType: 'json',
    timeout: 10000
  })

  if (res.data && res.data.access_token) {
    cachedToken = res.data.access_token
    // 百度token有效期30天，提前1小时过期
    tokenExpireTime = now + (res.data.expires_in - 3600) * 1000
    return cachedToken
  }
  throw new Error('获取access_token失败')
}

/**
 * 调用百度植物识别API
 */
async function recognizePlant(imageBase64) {
  const accessToken = await getAccessToken()
  const apiUrl = 'https://aip.baidubce.com/rest/2.0/image-classify/v1/plant?access_token=' + accessToken

  const res = await uniCloud.httpclient.request(apiUrl, {
    method: 'POST',
    data: {
      image: imageBase64,
      baike_num: 3  // 返回3条百科信息
    },
    contentType: 'application/x-www-form-urlencoded',
    dataType: 'json',
    timeout: 15000
  })

  return res.data
}

/**
 * 保存识别记录到数据库
 */
async function saveHistory(plantName, score) {
  const db = uniCloud.database()
  await db.collection('plant_history').add({
    plantName: plantName,
    score: score,
    createTime: Date.now()
  })
}

exports.main = async (event, context) => {
  const { image } = event

  if (!image) {
    return { code: -1, msg: '图片数据不能为空' }
  }

  if (BAIDU_API_KEY === 'YOUR_API_KEY') {
    return {
      code: -1,
      msg: '请先在云函数中配置百度AI的API_KEY和SECRET_KEY'
    }
  }

  try {
    // 调用百度AI识别
    const baiduResult = await recognizePlant(image)

    if (!baiduResult.result || baiduResult.result.length === 0) {
      return { code: 1, msg: '未识别到植物，请换个角度拍摄', data: { plants: [] } }
    }

    // 格式化结果
    const plants = baiduResult.result.map(item => {
      return {
        name: item.name || '未知',
        score: item.score || 0,
        baike: item.baike_info ? {
          description: item.baike_info.baike_description || '',
          image_url: item.baike_info.image_url || '',
          baike_url: item.baike_info.baike_url || ''
        } : null
      }
    })

    // 保存到数据库（只存第一条最可能的结果）
    try {
      await saveHistory(plants[0].name, plants[0].score)
    } catch (e) {
      console.error('保存历史记录失败（不影响识别结果）:', e)
    }

    return {
      code: 0,
      msg: '识别成功',
      data: { plants: plants }
    }
  } catch (e) {
    console.error('植物识别失败:', e)
    return {
      code: -1,
      msg: '识别服务异常: ' + (e.message || '未知错误')
    }
  }
}
