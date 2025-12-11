import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://cifvgvavzhvkodwxlsrm.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpZnZndmF2emh2a29kd3hsc3JtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwNDEwNzYsImV4cCI6MjA4MDYxNzA3Nn0.tg3Q_Jg0pTunOGKQwL0NYveDMoub_oW2Lmtk5_kTyu4"
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})  