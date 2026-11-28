'use server'

import { createClient } from '@/lib/supabase/server'
import type { Enquiry } from '@/lib/types'
import { revalidatePath } from 'next/cache'

export async function submitEnquiry(formData: FormData) {
  const supabase = await createClient()

  const data: Enquiry = {
    first_name: formData.get('firstName') as string,
    last_name: formData.get('lastName') as string,
    email: formData.get('email') as string,
    interest: formData.get('interest') as string,
    message: formData.get('message') as string | null,
  }

  const { error } = await supabase.from('enquiries').insert(data)

  if (error) {
    return { success: false, message: 'Something went wrong. Please try again.' }
  }

  return { success: true, message: 'Thank you! We will be in touch soon.' }
}

export async function uploadMedia(formData: FormData) {
  const supabase = await createClient()
  const file = formData.get('media') as File
  const title = formData.get('title') as string
  const caption = formData.get('description') as string
  const type = file.type.startsWith('video/') ? 'video' : 'image'

  const ext = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('ministry-media')
    .upload(fileName, file, { contentType: file.type })

  if (uploadError) {
    return { success: false, message: uploadError.message }
  }

  const { data: { publicUrl } } = supabase.storage
    .from('ministry-media')
    .getPublicUrl(fileName)

  const { error: dbError } = await supabase.from('media_posts').insert({
    title,
    caption: caption || null,
    type,
    storage_path: fileName,
    public_url: publicUrl,
  })

  if (dbError) {
    return { success: false, message: dbError.message }
  }

  revalidatePath('/gallery')
  revalidatePath('/admin')
  return { success: true, message: 'Published successfully!' }
}

export async function deleteMedia(id: string, storagePath: string) {
  const supabase = await createClient()

  await supabase.storage.from('ministry-media').remove([storagePath])
  const { error } = await supabase.from('media_posts').delete().eq('id', id)

  if (error) return { success: false, message: error.message }

  revalidatePath('/gallery')
  revalidatePath('/admin')
  return { success: true }
}

export async function deleteEnquiry(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('enquiries').delete().eq('id', id)

  if (error) return { success: false, message: error.message }

  revalidatePath('/admin')
  return { success: true }
}
