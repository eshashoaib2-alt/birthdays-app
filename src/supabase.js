import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://wospnzwcxjxxdsupmzcz.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indvc3BuendjeGp4eGRzdXBtemN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MDcyMTgsImV4cCI6MjA5MDE4MzIxOH0.tDgRhNBm_HmHm0a05lMNrdULYvLndSXOc050mkxeZX4";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);