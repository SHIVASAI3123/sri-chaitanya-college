const allowedTypes = new Set([
  'application/pdf',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'image/jpeg',
  'image/png',
  'image/webp',
])

export function validateMaterialFile(file, maxSizeMb = 25) {
  if (!file) return { valid: false, message: 'Choose a PDF, PPT or image attachment.' }
  if (!allowedTypes.has(file.type)) return { valid: false, message: 'Only PDF, PPT, JPG, PNG and WebP files are supported.' }
  if (file.size > maxSizeMb * 1024 * 1024) return { valid: false, message: `Attachment must be below ${maxSizeMb} MB.` }
  return { valid: true, message: '' }
}

export function createMaterialStorageService(provider) {
  return {
    async upload(file, context) {
      const validation = validateMaterialFile(file)
      if (!validation.valid) throw new Error(validation.message)
      if (!provider?.upload) {
        return { objectKey: `pending/${crypto.randomUUID()}`, fileName: file.name, contentType: file.type, size: file.size, context, state: 'provider-pending' }
      }
      return provider.upload(file, context)
    },
    async remove(objectKey) {
      if (provider?.remove) return provider.remove(objectKey)
      return { objectKey, state: 'provider-pending' }
    },
    async getDownloadUrl(objectKey) {
      if (provider?.getDownloadUrl) return provider.getDownloadUrl(objectKey)
      return { objectKey, url: null, state: 'provider-pending' }
    },
  }
}

export const materialStorage = createMaterialStorageService()
