import { createClient } from '../lib/client'

const supabase = createClient()

export async function uploadThumbnail(file: File, courseId: string) {
  const fileExt = file.name.split('.').pop()
  const filePath = `${courseId}.${fileExt}`

  const { error } = await supabase.storage
    .from('thumbnails')
    .upload(filePath, file, { upsert: true })

  if (error) throw error

  const { data } = supabase.storage
    .from('thumbnails')
    .getPublicUrl(filePath)

  return data.publicUrl
}