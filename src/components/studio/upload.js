// Talking to the dashboard API, and getting photos and videos from the phone to storage.
const PART = 8 * 1024 * 1024
const MAX_VIDEO = 240 * 1024 * 1024

export async function call(path, options = {}) {
  const response = await fetch(`/api/site/${path}`, options)
  const data = await response.json().catch(() => null)
  if (!response.ok || data === null) {
    const error = new Error(data?.error || 'The server did not answer. Check the internet and try again.')
    error.status = response.status
    throw error
  }
  return data
}

export const post = (path, body, method = 'POST') => call(path, { method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })

const toBlob = (canvas, type) => new Promise(resolve => canvas.toBlob(resolve, type, 0.82))

// Phone photos are several MB; make them light before sending.
export async function uploadPhoto(file, keepPng) {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => {
    throw new Error('This photo type cannot be opened. Use a JPG or PNG photo.')
  })
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  let blob = await toBlob(canvas, 'image/webp')
  if (blob.type !== 'image/webp') blob = await toBlob(canvas, keepPng ? 'image/png' : 'image/jpeg')
  const { url } = await call('upload', { method: 'POST', headers: { 'content-type': blob.type }, body: blob })
  return url
}

// Videos go up in pieces, so a weak signal only repeats one piece.
export async function uploadVideo(file, onProgress) {
  if (!['video/mp4', 'video/webm'].includes(file.type)) throw new Error('Please choose an MP4 video.')
  if (file.size > MAX_VIDEO) throw new Error('This video is over 240 MB. Export it smaller (1080p or 720p) and try again.')
  if (file.size > 40 * 1024 * 1024 && !window.confirm(`This video is ${Math.round(file.size / 1048576)} MB. It will load slowly on parents’ phones. A 720p export is much lighter. Upload it anyway?`)) return null
  const { key, uploadId } = await post('upload/start', { type: file.type })
  const total = Math.ceil(file.size / PART)
  const parts = []
  for (let i = 0; i < total; i++) {
    const query = new URLSearchParams({ key, uploadId, n: String(i + 1) })
    for (let attempt = 1; ; attempt++) {
      try {
        parts.push(await call(`upload/part?${query}`, { method: 'PUT', body: file.slice(i * PART, (i + 1) * PART) }))
        break
      } catch (error) {
        if (attempt === 3 || error.status === 401) throw error
      }
    }
    onProgress(Math.round(((i + 1) / total) * 100))
  }
  return (await post('upload/finish', { key, uploadId, parts })).url
}
