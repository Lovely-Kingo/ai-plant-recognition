/**
 * 图片转 base64 工具函数（多端兼容）
 * 支持：微信小程序 / H5 / App
 */
export function imageToBase64(filePath) {
  return new Promise((resolve, reject) => {
    // #ifdef MP-WEIXIN || MP-BAIDU || MP-QQ || MP-TOUTIAO
    const fs = uni.getFileSystemManager()
    try {
      const base64 = fs.readFileSync(filePath, 'base64')
      resolve(base64)
    } catch (e) {
      reject(e)
    }
    // #endif

    // #ifdef H5
    const xhr = new XMLHttpRequest()
    xhr.open('GET', filePath, true)
    xhr.responseType = 'arraybuffer'
    xhr.onload = function() {
      if (xhr.status === 200) {
        const bytes = new Uint8Array(xhr.response)
        let binary = ''
        for (let i = 0; i < bytes.length; i++) {
          binary += String.fromCharCode(bytes[i])
        }
        resolve(btoa(binary))
      } else {
        reject(new Error('Failed to load image'))
      }
    }
    xhr.onerror = function() {
      reject(new Error('Network error'))
    }
    xhr.send()
    // #endif

    // #ifdef APP-PLUS
    plus.io.resolveLocalFileSystemURL(filePath, (entry) => {
      entry.file((file) => {
        const reader = new plus.io.FileReader()
        reader.onloadend = (e) => {
          if (e.target.result) {
            const base64 = e.target.result.split(',')[1]
            resolve(base64)
          } else {
            reject(new Error('Read failed'))
          }
        }
        reader.onerror = () => reject(new Error('Read error'))
        reader.readAsDataURL(file)
      })
    }, (err) => reject(err))
    // #endif
  })
}
