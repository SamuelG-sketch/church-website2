export interface MediaPost {
  id: string
  title: string
  caption: string | null
  type: 'image' | 'video'
  storage_path: string
  public_url: string
  created_at: string
}

export interface Enquiry {
  first_name: string
  last_name: string
  email: string
  interest: string
  message: string | null
}

export interface EnquiryRecord extends Enquiry {
  id: string
  created_at: string
}
