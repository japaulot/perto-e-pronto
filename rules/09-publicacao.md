# Regra 09 — Publicação e produção

## Por quê
O site está na internet e outras pessoas usam. Cada push na main vira, em 1 ou 2 minutos, o site que os clientes veem. Um erro aqui não fica só no meu computador.

## Como o site é publicado
- Hospedagem: Vercel, ligada ao GitHub (docs/adr/0003-hospedagem.md). Produção = branch main.
- Publicar é fazer push na main. Não use a Vercel CLI e não crie vercel.json sem a minha aprovação.
- Commit e push seguem a rules/10-git-e-versionamento.md (autorização escrita a cada commit).

## Antes de propor um commit
- Rode npm run build e corrija os erros. Se o build falha aqui, falha na Vercel.
- Quando a mudança tocar no visual ou no fluxo, rode npm run start e me passe o endereço para eu testar no modo de produção.
- Mostre o git status e confirme que nenhum segredo, dado pessoal real ou pasta gerada vai junto.

## Variáveis de ambiente em produção
- Os valores ficam no .env.local (meu computador) e no painel da Vercel. Quem cadastra na Vercel sou eu.
- Variável nova: acrescente o nome no .env.example e me avise, dizendo se ela é Config (pode ser pública) ou Secret, e que é preciso fazer redeploy.
- Nunca escreva no código endereços de produção, chaves ou senhas. Para saber o endereço do site, use a variável que a Vercel fornece (VERCEL_PROJECT_PRODUCTION_URL), com um valor padrão para o meu computador.

## Diferenças de produção
- O servidor da Vercel é Linux: nomes de arquivos diferenciam maiúsculas de minúsculas. Use nomes minúsculos, sem acento e sem espaço, e importe exatamente como o arquivo se chama.
- O cookie de sessão usa secure em produção (NODE_ENV igual a production), além de httpOnly e sameSite lax.
- Produção e desenvolvimento usam o mesmo banco. Dados de teste são sempre fictícios, com o nome começando por "Teste".

## Senha do dono
- A senha do usuário inicial (seed) é didática e conhecida pela turma. A troca é opcional nesta aula, que usa dados fictícios.
- Se eu quiser trocar a senha depois, posso pedir orientação à IA, sem informar a senha nova no chat. A alteração do dado secreto é feita por mim no SQL Editor; mudanças de estrutura continuam seguindo a rules/07.
- Não crie migration, código, documento ou histórico com senhas, e nunca peça senha no chat.

## Quando a produção quebrar
- Primeiro eu restauro o serviço com Instant Rollback na Vercel. Depois investigamos.
- Peça o trecho dos Build Logs ou dos Runtime Logs, explique a causa em linguagem simples e proponha a correção numa spec ou tarefa.
- Correção no banco é sempre migration nova (rules/07).