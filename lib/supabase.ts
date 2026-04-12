import { createBrowserClient } from '@supabase/ssr'

export const supabase = createBrowserClient(
  'https://ctwymxqsphbaeabkjrtl.supabase.co',
  'sb_publishable_XOkmcDYiaFvYuQudknrbCg_nzE3Sf1v'
)