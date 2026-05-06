if (window.supabaseClient) {
  console.log("Supabase já inicializado");
} else {
  const SUPABASE_URL = "https://rfwpzfzhbzxjtduvgavx.supabase.co";
  const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmd3B6ZnpoYnp4anRkdXZnYXZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0MDE3NjgsImV4cCI6MjA5Mjk3Nzc2OH0.Fx6lyzeUqbdpDnf-La3G-5_hpGgMieghvJm9utQU1xY";

  window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  window.supabase = window.supabaseClient;

  console.log("Supabase criado");
}
