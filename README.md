# Minha Rotina

Painel de supervisão: To Do com IA, tarefas recorrentes, agenda, Passaporte, APE, Feedbacks, Manutenção, Indicadores, Documentos, progresso semanal, assistente e Evolução (pontos, níveis, missões, árvore e emblemas).

O app não tem servidor nem banco de dados: é só um site. Ele funciona no navegador do celular e pode ser instalado na tela de início.

## Publicar no GitHub Pages (uma vez)

1. Entre no GitHub e crie um repositório novo, por exemplo `minha-rotina`. Ele pode ser público.
2. Clique em **Add file › Upload files**. Arraste **o conteúdo** desta pasta: `index.html`, `sw.js`, `manifest.webmanifest`, `README.md` e as pastas `css`, `js`, `icons` e `emblemas`. Depois clique em **Commit changes**.
   - O `index.html` precisa ficar na raiz do repositório, e não dentro de outra pasta.
3. Vá em **Settings › Pages**. Em *Branch*, escolha `main` e a pasta `/ (root)`, depois clique em **Save**.
4. Em 1 ou 2 minutos aparece o link, algo como `https://seu-usuario.github.io/minha-rotina/`.
5. Abra o link no celular:
   - no **iPhone** (Safari): Compartilhar › **Adicionar à Tela de Início**;
   - no **Android** (Chrome): menu ⋮ › **Instalar app** (ou **Adicionar à tela inicial**).

## Onde ficam os seus dados

- Tudo o que você preenche fica salvo **no próprio celular**, no armazenamento do navegador, ligado ao endereço do app.
- Atualizar os arquivos no GitHub **não apaga nada**. O app só acrescenta campos novos quando precisa; nunca apaga dados antigos.
- Para não perder nada:
  1. **Não mude o endereço**: não renomeie o repositório e não troque o usuário do GitHub. Se o endereço mudar, o celular entende que é outro app e começa vazio. Se precisar mudar, use o backup.
  2. Faça um **backup** de vez em quando, em **Configurações › App › Exportar**. Para restaurar ou trocar de celular, use **Importar**.
  3. Se você instalou na tela de início, use sempre o app instalado. O iPhone guarda dados separados para o Safari e para o app instalado.

## Como fazer melhorias depois

1. Anote o que quer mudar. O que você pedir no **Assistente** e ele não souber fazer fica em **Configurações › App › Pedidos de melhoria**. O botão **Copiar lista** copia tudo.
2. Volte para a conversa com o Claude, cole a lista e peça os arquivos atualizados.
3. No GitHub, envie os arquivos novos por cima dos antigos (**Add file › Upload files** › **Commit changes**).
4. Abra o app com internet. Se aparecer o aviso "Nova versão instalada", feche e abra de novo.

Seus dados continuam lá, porque ficam no celular e não nos arquivos.

## Emblemas com a sua arte

Quando tiver as imagens, coloque-as na pasta `emblemas/` com o nome `serie-nivel.png`. O tamanho recomendado é 40×40 com fundo transparente. Por exemplo: `feedback-1.png` (Bronze) … `feedback-5.png` (Lendário).

Assim que uma imagem existe, ela substitui o desenho automático. As que ainda não existem continuam com o desenho do app.

Nomes das séries:
`feedback, equipe, escala, treino, comunica, mediador, talentos, reconhece, notas, importa, emissao, cmv, cmvsem, economia, pontos, orcamento, visitas, lojas, pcp, inventario, nps, encanto, auditoria, servico, fornecedor, manut, limpeza, docs, processos, melhoria, agenda, conecta, reunioes, pontual, produtiva, perfeita, chamas, madrugador, prioridade, missoes`

## Para quem for mexer no código

- O app é feito em HTML, CSS e JavaScript puro, com módulos ES. Não precisa de build.
- Para testar no computador, rode `python3 -m http.server` nesta pasta e abra `http://localhost:8000`.
- Os dados ficam em `localStorage`, na chave `minha-rotina:dados`. As regras de migração estão em `js/store.js`, na função `migrate`, e só acrescentam campos.
- A "IA" está em `js/ai.js`. Ela é local e funciona sem internet. Classifica a categoria, a loja, a prioridade e os pontos pelo texto, e aprende com as suas correções.
- O assistente está em `js/screens/assistente.js`.
