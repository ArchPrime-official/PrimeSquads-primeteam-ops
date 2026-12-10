// Supabase config — estas credenciais são públicas por design (chave publicável, sb_publishable_…;
// a anon JWT legada foi desligada em 10/12/2026).
// A anon key sozinha não dá acesso a nada — toda query passa pelas policies RLS.
// O JWT pessoal de cada usuário é o que autoriza o acesso aos dados dele.
export const SUPABASE_URL = 'https://xmqmuxwlecjbpubjdkoj.supabase.co';
export const SUPABASE_ANON_KEY =
  'sb_publishable_iVmq5IWg-lmjGyx4cJ9Whg_ojSW8Mmw';

// OAuth callback (loopback local — só a própria máquina acessa)
export const CALLBACK_PORT = 54321;
export const CALLBACK_PATH = '/callback';
export const CALLBACK_URL = `http://localhost:${CALLBACK_PORT}${CALLBACK_PATH}`;

// Nota: paths de session e preferences ficam em cli/paths.ts
// (separação: config = credenciais/endpoints; paths = onde o CLI persiste coisas)
