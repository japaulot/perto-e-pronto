# Regra 10 — Git, commits e publicação (fluxo da disciplina)

## Aviso: este é um fluxo acadêmico
Nesta disciplina trabalhamos sozinhos, num projeto de estudo com dados fictícios, e o agente faz o commit e o push direto na main. Isso NÃO é recomendado no mundo real. Em equipes e sistemas com usuários de verdade, ninguém envia direto para a main: o trabalho é feito numa branch própria, revisado por outra pessoa num Pull Request, validado num ambiente de homologação (branch dev, com banco de teste) e só então juntado na main, que fica protegida.

## Por quê
A main é a produção (rules/09): cada push muda, em 1 ou 2 minutos, o site que os clientes veem. Como não há outra pessoa revisando, a minha autorização escrita é a última barreira antes da publicação.

## O fluxo desta disciplina
- Trabalhe sempre na branch main. Não crie, troque, junte ou apague branches sem a minha aprovação.
- Um commit por spec ou tarefa concluída. Não misture mudanças sem relação no mesmo commit.
- Antes de qualquer git add, me mostre o "resumo do commit":
  1. o resultado do npm run build (rules/09);
  2. a lista de arquivos que vão entrar (novos, alterados e apagados), a partir do git status;
  3. a conferência de que nenhum segredo, dado pessoal real ou pasta gerada vai junto (rules/08);
  4. a mensagem de commit proposta;
  5. o aviso: "o push publica o site em produção".
- Espere eu escrever exatamente: autorizo o commit e o push
- Qualquer outra resposta ("ok", "pode", "sim", "manda") NÃO é autorização: pergunte de novo, mostrando a frase.
- A autorização vale só para aquele commit. Para o próximo, mostre um novo resumo e espere uma nova autorização.
- Com a autorização: git add só dos arquivos listados no resumo, git commit -m "mensagem" e git push origin main.
- Depois do push, me mostre o código do commit (hash) e me lembre de acompanhar o deploy na Vercel (aba Deployments).
- Se algo mudar entre o resumo e o commit (arquivo novo, build falhando), pare e mostre o resumo de novo.

## Mensagens de commit
- Em português, dizendo o que muda para quem usa: "adiciona página de privacidade", "corrige fotos do cardápio".
- Cite a spec quando houver: "spec 007: rodapé com telefone para reservas".

## Proibido sem a minha aprovação explícita
- git push --force, git reset --hard, git rebase, git clean, git commit --amend em commit já enviado, ou qualquer comando que reescreva ou apague o histórico.
- Alterar o git config, as configurações do repositório no GitHub ou o .gitignore para deixar de ignorar algum arquivo.
- Se o push for recusado (rejected, fetch first, non-fast-forward): pare, explique em linguagem simples o que aconteceu e proponha a solução. Nunca resolva com --force.
- Em caso de conflito: pare e me explique, arquivo por arquivo, antes de mudar qualquer coisa.

## Quando a produção quebrar depois de um push
- Eu faço o Instant Rollback na Vercel (rules/09). A correção vem num commit novo, com o mesmo fluxo de autorização. Nunca apague do histórico o commit que causou o problema.