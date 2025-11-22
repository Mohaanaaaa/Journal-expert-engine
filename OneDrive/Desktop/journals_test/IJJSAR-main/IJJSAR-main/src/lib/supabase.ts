import { createClient } from '@supabase/supabase-js'

// Use environment variables or fallback to safe defaults
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NDI1NDI0MDAsImV4cCI6MTk1ODExODQwMH0.placeholder'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface ContactSubmission {
  id?: string
  name: string
  email: string
  subject: string
  message: string
  type: string
  created_at?: string
  status?: string
}

export interface PaperSubmission {
  id?: string
  manuscript_id?: string
  corresponding_author: string
  email: string
  phone?: string
  affiliation: string
  co_authors?: string
  title: string
  abstract: string
  keywords: string
  category: string
  manuscript_file?: string
  cover_letter_file?: string
  status?: string
  created_at?: string
}

export interface EditorialMember {
  id?: string
  name: string
  title: string
  affiliation: string
  specialization: string
  email: string
  experience?: string
  created_at?: string
}

export interface ArchiveIssue {
  id?: string
  volume: number
  issue: number
  month: string
  year: number
  created_at?: string
  archive_articles?: ArchiveArticle[]
}

export interface ArchiveArticle {
  id?: string
  issue_id: string
  title: string
  authors: string
  pages: string
  doi: string
  created_at?: string
}