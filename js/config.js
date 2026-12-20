// Public values only. The anon key is safe in the browser because Row Level Security protects the data.
window.ZWB_CONFIG = {
  SUPABASE_URL: 'https://sjzcmxiidilpggsspwnb.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_EMXD8sBHrJsdIfGKak2ymQ_qsafAbHz',
  DEFAULT_COUNTRY_CODE: '+91',
  SUPPORT_EMAIL: 'nexaforge83@gmail.com',
  POLICY_VERSION: '2026-12',  // change this to ask every user to accept the policy again
  KG_PER_SERVING: 0.35,       // keep in sync with complete_donation(), impact_series() and platform_totals() in supabase/schema.sql
  CO2E_PER_KG: 2.5,           // estimated kg CO2e avoided per kg of food rescued
  SERVICE_FEE_PCT: 0.10       // keep in sync with reserve_donation() in supabase/schema.sql
};
