// ============================================================
//  B Focus X — Conexión a la nube (Supabase)
//  1) Creá un proyecto gratis en https://supabase.com
//  2) Corré supabase/schema.sql en  SQL Editor  (ver README)
//  3) Pegá abajo la "Project URL" y la clave "anon / publishable"
//     (Project Settings → API). Guardá el archivo y listo.
//  ALTERNATIVA con Google Sheets: pegá la URL de la aplicación web en `script`
//  (y la misma clave en `token` si la pusiste en Codigo.gs). Ver README.
//  Si queda vacío, la app funciona en modo local (solo este dispositivo).
// ============================================================
window.BFX_CLOUD = window.BFX_CLOUD || {
  url: '',   // ej: 'https://abcdefghij.supabase.co'
  key: '',   // ej: 'eyJhbGciOi...'  o  'sb_publishable_...'
  script: '', // ej: 'https://script.google.com/macros/s/AKfy.../exec'  (Google Sheets)
  token: ''   // opcional, igual al TOKEN de Codigo.gs
};
