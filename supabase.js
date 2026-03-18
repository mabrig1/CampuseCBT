import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://grxmmonuhgwrinaqagja.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdyeG1tb251aGd3cmluYXFhZ2phIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2NjgyMTksImV4cCI6MjA4OTI0NDIxOX0.sr77HzV7AW4YLPbFxrJhzGA1UPZiz1kozOfdKQdZSGM'; 

export const supabase = createClient(supabaseUrl, supabaseAnonKey);