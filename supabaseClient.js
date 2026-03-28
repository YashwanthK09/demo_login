const SUPABASE_URL = "https://qcysqtqxrfktenktxaxm.supabase.co";
const SUPABASE_KEY = "sb_publishable_Ib5Vyf9z4X-WzBTtGowJBQ_wUVTbFyJ";

export const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);