# Simulado CFO PMPR - Direito Aplicado à Atividade Policial

Aplicação web em React + Vite + Tailwind CSS com sincronização em nuvem via **Supabase** (login apenas por nome de usuário, sem senha) e salvamento local automático.

## Modos Disponíveis
1. **Estudo:** Banco completo com 200 questões inéditas e únicas (100 V/F + 100 Múltipla Escolha) baseadas exclusivamente no material da disciplina, com correção comentada imediata.
2. **Simulado:** Sorteio aleatório de 30 questões do banco com nota e gabarito apenas ao finalizar.
3. **Estudo Prova Antiga:** Reprodução integral da Verificação Final (1ª Questão: itens 01 a 21; 2ª Questão: itens 22 a 30) com gabarito e justificativa na hora.
4. **Simulado Prova Antiga:** Reprodução fiel da prova antiga com nota (0 a 10) e correção exibidas somente após concluir toda a prova.

## Configuração na Vercel (Sincronização entre dispositivos)
1. No painel do seu projeto na **Vercel**, acesse **Settings > Environment Variables**.
2. Adicione as duas variáveis:
   - `VITE_SUPABASE_URL` = URL do seu projeto no Supabase (ex: `https://xxxx.supabase.co`)
   - `VITE_SUPABASE_ANON_KEY` = `sb_publishable_zOm8YnOkuQbqAPJhVdbXlQ_ss2pEkZj`
3. Faça o **Redeploy** na Vercel.
