// Conteúdo da Evolução: níveis, virtudes e árvore de habilidades.
export const LEVELS_RAW = [
  ['Organização pessoal', 'Ter uma rotina clara antes de cuidar da rotina dos outros.', ['Cadastre todas as suas tarefas recorrentes no app', 'Use o app todos os dias por 1 semana'], 'Título "Recruta" no perfil'],
  ['Gestão do tempo', 'Fazer primeiro o que vale mais, e não o que grita mais alto.', ['Dê pontos de 1 a 10 a todas as tarefas', 'Reserve na agenda 2 blocos fixos de visita por semana'], 'Moldura de perfil Bronze'],
  ['Conhecer a equipe', 'Saber quem é quem, o que cada um faz e o que espera.', ['Cadastre todos os colaboradores e funções das lojas', 'Converse 5 minutos com cada pessoa da equipe'], 'Tema de cores Esmeralda'],
  ['Comunicação clara', 'Combinar com clareza para não precisar repetir.', ['Faça uma reunião de 15 min com pauta escrita', 'Envie um resumo com decisões e prazos depois de cada reunião'], 'Recompensa pessoal: café especial'],
  ['Feedback', 'Elogiar e corrigir de um jeito que a pessoa entende e melhora.', ['Dê 5 feedbacks no modelo situação · comportamento · impacto', 'Peça feedback sobre você para 2 gerentes'], 'Moldura Prata + título "Supervisor"'],
  ['Indicadores (CMV e NPS)', 'Entender os números e o que move cada um.', ['Calcule o CMV de cada loja e liste 3 causas de variação', 'Leia as últimas 20 avaliações de clientes e anote os padrões'], 'Avatar em pixel art'],
  ['Padrões de operação', 'Garantir que as lojas funcionem do mesmo jeito, com ou sem você presente.', ['Padronize o checklist de abertura e fechamento nas 2 lojas', 'Faça 1 visita surpresa com o checklist em cada loja', 'Treine 1 gerente para conduzir o checklist sem você'], 'Recompensa pessoal: almoço especial'],
  ['Controle financeiro', 'Cuidar do dinheiro da loja como se fosse seu.', ['Acompanhe o fechamento de caixa por 2 semanas sem falhas', 'Mapeie os 3 maiores desperdícios e proponha uma ação'], 'Tema Noite Dourada + 200 XP bônus'],
  ['Resolução de problemas', 'Atacar a causa, não só o sintoma.', ['Use os 5 porquês em um problema que se repete', 'Monte um plano de ação com responsável e prazo'], 'Moldura Ouro + título "Sênior"'],
  ['Delegação', 'Confiar tarefas aos gerentes e acompanhar sem fazer por eles.', ['Delegue 3 tarefas com prazo e combine o acompanhamento', 'Passe 1 semana sem fazer tarefas que já foram delegadas'], 'Recompensa pessoal: livro de gestão'],
  ['Desenvolver pessoas', 'Fazer a equipe crescer junto com os resultados.', ['Crie um plano de desenvolvimento para 1 colaborador promissor', 'Conduza 1 treinamento curto para a equipe'], 'Efeito de comemoração personalizado'],
  ['Experiência do cliente', 'Olhar a loja com os olhos de quem compra.', ['Faça uma visita como cliente oculto', 'Resolva o motivo de reclamação mais citado do mês'], 'Recompensa pessoal: tarde livre'],
  ['Gestão de conflitos', 'Mediar desentendimentos antes que virem problema.', ['Conduza uma conversa estruturada entre duas partes', 'Combine regras de convivência com a equipe'], 'Moldura Diamante + título "Gestor"'],
  ['Planejamento', 'Pensar o mês antes de ele começar.', ['Monte o plano do mês com metas por loja', 'Revise o plano toda segunda-feira por 4 semanas'], 'Recompensa pessoal: curso online'],
  ['Manutenção preventiva', 'Evitar a quebra em vez de correr atrás do conserto.', ['Monte um calendário de manutenção preventiva', 'Fique 1 mês sem nenhuma manutenção atrasada'], 'Emblema exclusivo "Veterano"'],
  ['Formar líderes', 'Preparar quem pode ocupar o seu lugar.', ['Escolha e prepare um gerente substituto', 'Deixe o substituto conduzir 1 semana inteira'], 'Recompensa pessoal: jantar em família'],
  ['Negociação', 'Conseguir boas condições sem desgastar a relação.', ['Renegocie com 1 fornecedor e registre o ganho', 'Negocie uma meta desafiadora com um gerente'], 'Título "Mestre" + moldura animada'],
  ['Melhoria contínua', 'Testar pequeno, medir e espalhar o que funciona.', ['Teste 1 melhoria em uma loja por 2 semanas', 'Replique na outra loja e compare os números'], 'Recompensa pessoal: dia de folga'],
  ['Visão estratégica', 'Ligar o dia a dia aos objetivos da empresa.', ['Apresente os resultados do trimestre com propostas', 'Defina 3 prioridades para o próximo semestre'], 'Emblema exclusivo "Estrategista"'],
  ['Liderança inspiradora', 'Ser referência para outros gestores.', ['Seja mentor de outro supervisor por 1 mês', 'Compartilhe uma prática sua que virou padrão'], 'Título "Lenda da Gestão" + grande recompensa definida por você']
];
export const VIRTUES = [
  ['Pontualidade', 'Cumprir o que combinou, na hora que combinou.', ['Chegue antes do horário em todas as visitas da semana', 'Ajude um colaborador que costuma atrasar a montar a própria rotina']],
  ['Organização', 'Ter cada coisa no seu lugar, inclusive as prioridades.', ['Organize sua pasta de documentos e a agenda da semana', 'Ensine um gerente a organizar o quadro de escalas']],
  ['Escuta', 'Ouvir para entender, não para responder.', ['Faça 3 conversas só ouvindo, sem dar solução', 'Ajude um colaborador tímido a se posicionar na reunião']],
  ['Clareza', 'Falar de um jeito que não deixa dúvida.', ['Escreva instruções que alguém novo consiga seguir sozinho', 'Ajude um gerente a passar orientações em 3 frases']],
  ['Coragem', 'Ter a conversa difícil em vez de adiar.', ['Faça o feedback de correção que você vinha adiando', 'Ajude um gerente a se preparar para um feedback difícil']],
  ['Curiosidade', 'Perguntar o porquê dos números.', ['Investigue a maior variação de CMV do mês até achar a causa', 'Ensine um colaborador a ler o relatório de vendas']],
  ['Disciplina', 'Fazer o certo todos os dias, mesmo quando ninguém está olhando.', ['Conclua as diárias antes das 10h por 10 dias seguidos', 'Ajude um gerente a criar o hábito do checklist diário', 'Toda sexta, anote o que ajudou e o que atrapalhou sua rotina']],
  ['Responsabilidade', 'Assumir o resultado, bom ou ruim.', ['Assuma um erro na frente da equipe e mostre o plano de correção', 'Ajude um caixa a fechar o caixa sem diferenças']],
  ['Persistência', 'Não largar o problema na metade.', ['Acompanhe um problema até ele parar de se repetir', 'Ajude um colaborador a dominar uma tarefa em que tinha dificuldade']],
  ['Confiança', 'Dar espaço para os outros fazerem.', ['Deixe um gerente decidir algo sozinho e apoie a decisão', 'Ajude um colaborador a ganhar autonomia em uma tarefa nova']],
  ['Generosidade', 'Compartilhar o que sabe sem medo de perder espaço.', ['Ensine uma habilidade sua para alguém da equipe', 'Ajude um colaborador a desenvolver a habilidade que falta para ser promovido']],
  ['Empatia', 'Sentir o que o cliente e a equipe sentem.', ['Trabalhe um turno na função de um colaborador', 'Ajude um atendente a lidar melhor com cliente insatisfeito']],
  ['Serenidade', 'Manter a calma quando tudo pega fogo.', ['Conduza uma situação de crise sem levantar a voz', 'Ajude um gerente a lidar com a pressão do horário de pico']],
  ['Visão de futuro', 'Enxergar além da semana.', ['Defina onde quer que cada loja esteja em 6 meses', 'Ajude um gerente a montar as metas da própria loja']],
  ['Prudência', 'Prevenir em vez de remediar.', ['Antecipe 3 riscos do mês e trate antes que aconteçam', 'Ensine a equipe a avisar sobre defeitos logo no começo']],
  ['Humildade', 'Saber que o time vai mais longe que você.', ['Peça ajuda e reconheça em público quem ajudou', 'Ajude seu substituto a desenvolver as habilidades que ainda faltam']],
  ['Integridade', 'Fazer acordos justos e cumprir todos.', ['Cumpra 100% dos combinados do mês com fornecedores e equipe', 'Ajude um gerente a negociar escalas de forma justa']],
  ['Excelência', 'Fazer bem feito, sempre um pouco melhor que ontem.', ['Eleve um padrão da loja e mantenha por 1 mês', 'Ajude um colaborador a passar de bom a excelente na função dele']],
  ['Sabedoria', 'Escolher bem o que fazer e o que deixar de fazer.', ['Corte uma atividade que não gera resultado', 'Ajude um gerente a priorizar usando os pontos de 1 a 10']],
  ['Inspiração', 'Ser o exemplo que você quer ver.', ['Conte sua trajetória para a equipe', 'Ajude um colaborador a montar o plano de carreira dele']]
];
export const BRANCHES = [
  { id: 'p', name: 'Pessoas', color: '#E5484D', rib: ['#E5484D', '#FF8A8D', '#B71C1C', '#7F0000', '#FFFFFF'],
    map: ['.hh...hh...hh.', 'hssh.hssh.hssh', 'hssh.hssh.hssh', '.ss...ss...ss.', 'aaaa.bbbb.cccc', 'aaaa.bbbb.cccc', 'aaaa.bbbb.cccc', 'aaaa.bbbb.cccc'], pal: { h: '#5D4037', s: '#FFCC80', a: '#EF5350', b: '#42A5F5', c: '#66BB6A' },
    sk: [
      ['Escuta ativa', 'Escuta', 'Entender o que a equipe precisa antes de agir.', 'Faça 5 conversas individuais de 10 minutos.', 'Libera o modelo de conversa 1:1 na tela de Equipe.', 1],
      ['Feedback estruturado', 'Feedback', 'Elogiar e corrigir com método, sem deixar dúvida.', 'Dê 10 feedbacks no modelo situação · comportamento · impacto.', 'Libera o roteiro de feedback ao marcar ✓ um colaborador.', 3],
      ['Desenvolver talentos', 'Talentos', 'Fazer cada pessoa crescer em uma habilidade.', 'Monte o plano de desenvolvimento de 2 colaboradores.', 'Libera o campo "habilidade em desenvolvimento" em cada colaborador.', 6],
      ['Formar líderes', 'Líderes', 'Preparar gerentes que tocam a loja sem você.', 'Prepare um substituto e deixe-o conduzir por 1 mês.', 'Libera o painel de sucessão da equipe.', 10]
    ] },
  { id: 'o', name: 'Operação', color: '#F2B630', rib: ['#F2B630', '#FFE08A', '#C68A10', '#8D5A00', '#3A2600'],
    map: ['.rrwwrrwwrrww.', 'rrwwrrwwrrwwrr', 'rrwwrrwwrrwwrr', '.hhhhhhhhhhhh.', '.yyyyyyyyyyyy.', '.ycccyyyycccy.', '.ycwcyddycwcy.', '.ycccyddycccy.', '.yyyyyddyyyyy.', '.yyyyydgyyyyy.', '.yyyyyddyyyyy.', 'ssssssssssssss'], pal: { r: '#E53935', w: '#FFFFFF', h: '#B71C1C', y: '#FFE0B2', c: '#81D4FA', d: '#795548', g: '#FFC107', s: '#9E9E9E' },
    sk: [
      ['Rotina de loja', 'Rotina', 'Saber o que precisa acontecer em cada turno.', 'Acompanhe a abertura e o fechamento nas 2 lojas.', 'Libera os checklists de abertura e fechamento prontos.', 1],
      ['Padrões e checklists', 'Padrões', 'Garantir o mesmo padrão em todas as lojas.', 'Faça 4 visitas com checklist completo.', 'Libera a nota de padrão por loja, de 0 a 100.', 3],
      ['Resolver problemas', 'Problemas', 'Atacar a causa, não só o sintoma.', 'Resolva 3 problemas usando os 5 porquês.', 'Libera o modelo de plano de ação.', 6],
      ['Melhoria contínua', 'Melhoria', 'Testar pequeno, medir e espalhar o que funciona.', 'Teste uma melhoria em uma loja e replique na outra.', 'Libera o comparativo entre lojas.', 10]
    ] },
  { id: 'f', name: 'Finanças', color: '#5B9BFF', rib: ['#3D7BEA', '#8DB5FF', '#224A99', '#132B5C', '#FFFFFF'],
    map: ['...........aa.', '...........aa.', '........bb.aa.', '........bb.aa.', '.....cc.bb.aa.', '.....cc.bb.aa.', '..dd.cc.bb.aa.', '..dd.cc.bb.aa.', '..dd.cc.bb.aa.', 'gggggggggggggg'], pal: { a: '#26C281', b: '#42A5F5', c: '#FFCA28', d: '#EF5350', g: '#78909C' },
    sk: [
      ['Leitura de números', 'Números', 'Entender o que cada indicador está dizendo.', 'Revise CMV, ticket médio e vendas por 2 semanas.', 'Libera o resumo financeiro semanal no Início.', 1],
      ['Controle de CMV', 'CMV', 'Manter o custo da mercadoria dentro da meta.', 'Feche 4 semanas com o CMV na meta.', 'Libera o alerta quando o CMV passa da meta.', 4],
      ['Reduzir desperdício', 'Perdas', 'Achar e cortar as perdas da loja.', 'Mapeie e reduza os 3 maiores desperdícios.', 'Libera o registro de perdas por loja.', 7],
      ['Gestão de resultados', 'Resultado', 'Planejar e entregar o resultado do mês.', 'Feche 3 meses dentro do orçamento.', 'Libera a projeção de resultado do mês.', 11]
    ] },
  { id: 'c', name: 'Clientes', color: '#2DB3A6', rib: ['#2DB3A6', '#7FE5DA', '#1A7A70', '#0E4A44', '#FFFFFF'],
    map: ['......yy......', '......yy......', '.....yyyy.....', 'yyyyyyyyyyyyyy', '.yyyeyyyyeyyo.', '..yyeyyyyeyo..', '...yyyyyyyoo..', '...yyeyyeyo...', '..yyyyeeyyyo..', '..yyyyyyyyyo..', '.yyyyo..yyyyo.', '.yyo......yyo.', '.yo........yo.'], pal: { y: '#FFD54F', o: '#FFA000', e: '#5D4037' },
    sk: [
      ['Olhar do cliente', 'Olhar', 'Enxergar a loja com os olhos de quem compra.', 'Faça uma visita como cliente oculto.', 'Libera o checklist de cliente oculto.', 2],
      ['Tratar reclamações', 'Reclamação', 'Transformar uma reclamação em fidelidade.', 'Responda 10 reclamações em até 24 horas.', 'Libera o atalho de resposta a reclamações.', 4],
      ['NPS na prática', 'NPS', 'Mover a nota com ações concretas.', 'Suba o NPS de uma loja em 5 pontos.', 'Libera o NPS por loja e por motivo.', 8],
      ['Encantamento', 'Encantar', 'Criar momentos que o cliente lembra.', 'Implante um ritual de encantamento nas 2 lojas.', 'Libera o mural de elogios de clientes.', 12]
    ] },
  { id: 'a', name: 'Autogestão', color: '#A47BFF', rib: ['#8B5CF6', '#C4A8FF', '#5B34B0', '#36206B', '#FFFFFF'],
    map: ['....rrrrrr....', '..rrwwwwwwrr..', '.rwwwwewwwwwr.', '.rwwwwewwwwwr.', 'rwwwwwewwwwwwr', 'rwwwwwewwwwwwr', 'rwwwwweeeeewwr', 'rwwwwwwwwwwwwr', 'rwwwwwwwwwwwwr', '.rwwwwwwwwwwr.', '..rrwwwwwwrr..', '....rrrrrr....'], pal: { r: '#8B5CF6', w: '#FFFFFF', e: '#263238' },
    sk: [
      ['Organização', 'Organização', 'Ter tudo no lugar, inclusive as prioridades.', 'Use o app todos os dias por 2 semanas.', 'Libera os modelos de rotina semanal.', 1],
      ['Gestão do tempo', 'Tempo', 'Fazer primeiro o que vale mais.', 'Conclua no prazo as tarefas de 9 e 10 pontos por 2 semanas.', 'Libera o planejamento do dia por pontos.', 3],
      ['Disciplina', 'Disciplina', 'Manter o padrão todos os dias.', 'Faça 21 dias seguidos com todas as diárias.', 'Libera 2 folgas por semana na sequência.', 7],
      ['Equilíbrio sob pressão', 'Equilíbrio', 'Decidir bem nos dias mais difíceis.', 'Passe um mês sem atrasar nenhuma tarefa crítica.', 'Libera o modo foco: só o essencial do dia.', 12]
    ] }
];

export const LEVELS = LEVELS_RAW.map((d, i) => ({ n: i + 1, comp: d[0], desc: d[1], acts: d[2], reward: d[3], virtue: VIRTUES[i][0], vdesc: VIRTUES[i][1], vacts: VIRTUES[i][2] }));
