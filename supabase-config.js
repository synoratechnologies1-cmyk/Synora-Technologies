// Synora Technologies - Supabase Configuration

const SUPABASE_URL = "https://aewuctguacldmniguhym.supabase.co";

// Apni Supabase Publishable Key yahan paste karo
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Ij_3V3GTwrC3nVtdtVTofw_xQxBX8IO";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);