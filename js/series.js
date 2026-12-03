// 40 séries de emblemas × 5 níveis (Bronze, Prata, Ouro, Esmeralda, Lendário).
// stat: número calculado pelo próprio app a partir do que você faz.
// stat 'manual': coisas que o app não tem como ver sozinho; você registra +1 no próprio emblema.
// Para trocar a arte, coloque emblemas/<id>-<nível>.png (ex.: emblemas/feedback-1.png).

export const TIERS = ['Bronze', 'Prata', 'Ouro', 'Esmeralda', 'Lendário'];
export const AREAS = {
  equipe: ['Equipe', '#E5484D'],
  notas: ['Notas e financeiro', '#5B9BFF'],
  lojas: ['Lojas', '#F2B630'],
  manut: ['Manutenção e documentos', '#2DB3A6'],
  agenda: ['Agenda', '#A47BFF'],
  prod: ['Produtividade', '#F07A2B']
};

const S = (id, name, area, icon, stat, unit, tiers) => ({ id, name, area, icon, stat, unit, tiers: tiers.map(([req, goal]) => ({ req, goal })) });

export const SERIES = [
  // Equipe
  S('feedback', 'Feedbacks', 'equipe', 'chat', 'fbGiven', 'feedbacks', [['Marque 25 feedbacks como feitos', 25], ['Chegue a 100 feedbacks', 100], ['Chegue a 300 feedbacks', 300], ['Chegue a 700 feedbacks', 700], ['Chegue a 1.500 feedbacks', 1500]]),
  S('equipe', 'Equipe em dia', 'equipe', 'people', 'fbFullMonths', 'meses', [['Feche 1 mês com feedback para toda a equipe das 2 lojas', 1], ['Feche 3 meses assim', 3], ['Feche 6 meses assim', 6], ['Feche 12 meses assim', 12], ['Feche 24 meses assim', 24]]),
  S('escala', 'Escala certa', 'equipe', 'clipboard', 'escalaOnTime', 'semanas', [['Revise a escala no prazo em 4 semanas', 4], ['Em 12 semanas', 12], ['Em 26 semanas', 26], ['Em 52 semanas', 52], ['Em 104 semanas', 104]]),
  S('treino', 'Treinador', 'equipe', 'book', 'manual', 'treinos', [['Conduza 1 treinamento com a equipe', 1], ['Conduza 5 treinamentos com avaliação de quem participou', 5], ['Conduza 15 treinamentos', 15], ['Conduza 30 treinamentos', 30], ['Conduza 60 treinamentos', 60]]),
  S('comunica', 'Comunicador', 'equipe', 'megaphone', 'manual', 'reuniões', [['Faça 5 reuniões com pauta enviada antes e resumo depois', 5], ['Faça 20 reuniões assim', 20], ['Faça 50 reuniões assim', 50], ['Faça 100 reuniões assim', 100], ['Faça 200 reuniões assim', 200]]),
  S('mediador', 'Mediador', 'equipe', 'handshake', 'manual', 'conflitos', [['Resolva 1 conflito com conversa estruturada entre as partes', 1], ['Resolva 3 sem escalar para a diretoria', 3], ['Resolva 8', 8], ['Resolva 15', 15], ['Resolva 30, com as duas partes satisfeitas no acompanhamento', 30]]),
  S('talentos', 'Formador de talentos', 'equipe', 'rocket', 'manual', 'marcos', [['Monte o plano de desenvolvimento de 1 colaborador', 1], ['Acompanhe planos por 3 meses (registre cada mês)', 3], ['Leve 1 colaborador até a promoção (conta 5)', 8], ['Forme 1 gerente (conta 10)', 18], ['Some 35 marcos de desenvolvimento', 35]]),
  S('reconhece', 'Reconhecimento', 'equipe', 'gift', 'manual', 'reconhecimentos', [['Reconheça em público 10 colaboradores', 10], ['Faça 40 reconhecimentos ligados a resultado', 40], ['Faça 100', 100], ['Faça 200', 200], ['Faça 400', 400]]),
  // Notas e financeiro
  S('notas', 'Notas e financeiro', 'notas', 'receipt', 'cat_notas', 'tarefas', [['Conclua 30 tarefas de Notas e financeiro', 30], ['Conclua 100', 100], ['Conclua 250', 250], ['Conclua 600', 600], ['Conclua 1.200', 1200]]),
  S('importa', 'Importação de notas', 'notas', 'folder', 'importaOnTime', 'meses', [['Importe todas as notas até o dia 3', 1], ['Em 3 meses', 3], ['Em 6 meses', 6], ['Em 12 meses', 12], ['Em 24 meses', 24]]),
  S('emissao', 'Emissão em dia', 'notas', 'stamp', 'emissaoOnTime', 'emissões', [['Emita as notas pendentes e de eventos até o último dia (2 emissões)', 2], ['6 emissões no prazo', 6], ['12 emissões no prazo', 12], ['24 emissões no prazo', 24], ['48 emissões no prazo', 48]]),
  S('cmv', 'CMV na meta', 'notas', 'bars', 'ind_CMV', 'meses-loja', [['Feche 1 mês com CMV na meta em uma loja', 1], ['6 meses-loja na meta', 6], ['12 meses-loja na meta', 12], ['24 meses-loja na meta', 24], ['48 meses-loja na meta', 48]]),
  S('cmvsem', 'Conferência de CMV', 'notas', 'register', 'cmvOnTime', 'semanas', [['Confira o CMV semanal na segunda até 12h, 4 vezes', 4], ['12 vezes', 12], ['26 vezes', 26], ['52 vezes', 52], ['104 vezes', 104]]),
  S('economia', 'Economia', 'notas', 'piggy', 'manual', 'ações', [['Registre 1 ação que reduziu desperdício', 1], ['5 ações', 5], ['12 ações', 12], ['25 ações', 25], ['50 ações', 50]]),
  S('pontos', 'Pontuador', 'notas', 'coin', 'points', 'pontos', [['Some 1.000 pontos', 1000], ['Some 5.000 pontos', 5000], ['Some 15.000 pontos', 15000], ['Some 40.000 pontos', 40000], ['Some 100.000 pontos', 100000]]),
  S('orcamento', 'Negociador', 'notas', 'scale', 'manual', 'negociações', [['Renegocie com 1 fornecedor e registre o ganho', 1], ['3 negociações com ganho', 3], ['8 negociações', 8], ['15 negociações', 15], ['30 negociações', 30]]),
  // Lojas
  S('visitas', 'Visitas às lojas', 'lojas', 'store', 'manual', 'visitas', [['Faça 20 visitas com checklist', 20], ['80 visitas', 80], ['200 visitas', 200], ['500 visitas', 500], ['1.000 visitas', 1000]]),
  S('lojas', 'Operação de loja', 'lojas', 'key', 'cat_lojas', 'tarefas', [['Conclua 50 tarefas de Lojas', 50], ['Conclua 200', 200], ['Conclua 600', 600], ['Conclua 1.500', 1500], ['Conclua 3.000', 3000]]),
  S('pcp', 'PCP em dia', 'lojas', 'chefhat', 'pcpEarly', 'dias', [['Lance o PCP até 10h em 14 dias', 14], ['Em 60 dias', 60], ['Em 150 dias', 150], ['Em 300 dias', 300], ['Em 600 dias', 600]]),
  S('inventario', 'Inventário sincronizado', 'lojas', 'box', 'inventarioOnTime', 'dias', [['Sincronize os inventários no dia, 14 vezes', 14], ['60 vezes', 60], ['150 vezes', 150], ['300 vezes', 300], ['600 vezes', 600]]),
  S('nps', 'Cliente feliz', 'lojas', 'smiley', 'ind_NPS', 'meses-loja', [['Feche 1 mês com NPS na meta em uma loja', 1], ['6 meses-loja na meta', 6], ['12 meses-loja', 12], ['24 meses-loja', 24], ['48 meses-loja', 48]]),
  S('encanto', 'Encantamento', 'lojas', 'heart', 'manual', 'elogios', [['Registre 10 elogios de clientes', 10], ['40 elogios', 40], ['100 elogios', 100], ['250 elogios', 250], ['500 elogios', 500]]),
  S('auditoria', 'Auditoria aprovada', 'lojas', 'magnifier', 'ind_Auditoria', 'meses-loja', [['Feche 1 mês com Auditoria na meta em uma loja', 1], ['6 meses-loja na meta', 6], ['12 meses-loja', 12], ['24 meses-loja', 24], ['48 meses-loja', 48]]),
  S('servico', 'Cliente oculto', 'lojas', 'plate', 'manual', 'visitas', [['Faça 1 visita como cliente oculto e corrija o que achou', 1], ['4 visitas', 4], ['12 visitas em turnos diferentes', 12], ['24 visitas', 24], ['48 visitas', 48]]),
  S('fornecedor', 'Recebimento', 'lojas', 'truck', 'manual', 'entregas', [['Confira 20 entregas com nota e pedido batendo', 20], ['80 entregas', 80], ['200 entregas', 200], ['500 entregas', 500], ['1.000 entregas', 1000]]),
  // Manutenção e documentos
  S('manut', 'Manutenção no prazo', 'manut', 'wrench', 'maintOnTime', 'manutenções', [['Conclua 5 manutenções dentro do prazo', 5], ['Conclua 20', 20], ['Conclua 50', 50], ['Conclua 120', 120], ['Conclua 250', 250]]),
  S('limpeza', 'Limpeza preventiva', 'manut', 'broom', 'limpezaOnTime', 'meses', [['Faça a limpeza preventiva até o dia 15', 1], ['Em 3 meses', 3], ['Em 6 meses', 6], ['Em 12 meses', 12], ['Em 24 meses', 24]]),
  S('docs', 'Documentos em dia', 'manut', 'scroll', 'docsRenewed', 'renovações', [['Renove 1 documento antes de vencer', 1], ['Renove 4', 4], ['Renove 10', 10], ['Renove 20', 20], ['Renove 40', 40]]),
  S('processos', 'Processos', 'manut', 'gear', 'manual', 'processos', [['Padronize 1 processo com checklist', 1], ['3 processos', 3], ['6 processos', 6], ['10 processos', 10], ['Um processo seu adotado pela rede (registre 20)', 20]]),
  S('melhoria', 'Melhoria contínua', 'manut', 'lamp', 'manual', 'melhorias', [['Teste 1 melhoria e meça o resultado', 1], ['3 melhorias medidas', 3], ['8 melhorias', 8], ['15 melhorias', 15], ['30 melhorias', 30]]),
  // Agenda
  S('agenda', 'Compromissos', 'agenda', 'calendar', 'agendaPast', 'compromissos', [['Cumpra 10 compromissos da agenda', 10], ['40 compromissos', 40], ['100 compromissos', 100], ['250 compromissos', 250], ['500 compromissos', 500]]),
  S('conecta', 'Conecta', 'agenda', 'globe', 'conecta', 'Conectas', [['Participe de 1 Conecta', 1], ['3 Conectas', 3], ['6 Conectas', 6], ['12 Conectas', 12], ['24 Conectas', 24]]),
  S('reunioes', 'Reuniões que decidem', 'agenda', 'coffee', 'manual', 'reuniões', [['Saia de 5 reuniões com decisão, responsável e prazo', 5], ['20 reuniões', 20], ['50 reuniões', 50], ['100 reuniões', 100], ['200 reuniões', 200]]),
  S('pontual', 'Pontualidade', 'agenda', 'hourglass', 'onTime', 'tarefas', [['Conclua 30 tarefas com prazo até o prazo', 30], ['150 tarefas', 150], ['500 tarefas', 500], ['1.200 tarefas', 1200], ['3.000 tarefas', 3000]]),
  // Produtividade
  S('produtiva', 'Semana produtiva', 'prod', 'trophy', 'weeks80', 'semanas', [['Feche 2 semanas com 80% ou mais', 2], ['8 semanas', 8], ['20 semanas', 20], ['40 semanas', 40], ['80 semanas', 80]]),
  S('perfeita', 'Semana perfeita', 'prod', 'crown', 'weeks100', 'semanas', [['Feche 1 semana com 100%', 1], ['3 semanas', 3], ['8 semanas', 8], ['16 semanas', 16], ['30 semanas', 30]]),
  S('chamas', 'Em chamas', 'prod', 'fire', 'streak', 'dias seguidos', [['Faça todas as diárias por 7 dias seguidos', 7], ['21 dias seguidos', 21], ['60 dias seguidos', 60], ['150 dias seguidos', 150], ['365 dias seguidos', 365]]),
  S('madrugador', 'Madrugador', 'prod', 'sun', 'early', 'dias', [['Conclua todas as diárias até 10h em 10 dias', 10], ['30 dias', 30], ['80 dias', 80], ['160 dias', 160], ['300 dias', 300]]),
  S('prioridade', 'Prioridade máxima', 'prod', 'bolt', 'highDone', 'tarefas', [['Conclua 20 tarefas urgentes ou altas', 20], ['80 tarefas', 80], ['200 tarefas', 200], ['500 tarefas', 500], ['1.000 tarefas', 1000]]),
  S('missoes', 'Missões diárias', 'prod', 'clock', 'chests', 'baús', [['Abra 5 baús de missões diárias', 5], ['20 baús', 20], ['60 baús', 60], ['150 baús', 150], ['300 baús', 300]])
];

export function seriesValue(sr, st, manual) {
  if (sr.stat === 'manual') return manual[sr.id] || 0;
  if (sr.stat.startsWith('cat_')) return st.cat[sr.stat.slice(4)] || 0;
  if (sr.stat.startsWith('ind_')) return st.indMeta[sr.stat.slice(4)] || 0;
  return st[sr.stat] || 0;
}

// nível atual (0 = nenhum, 1..5)
export function seriesTier(sr, v) { let t = 0; while (t < 5 && v >= sr.tiers[t].goal) t++; return t; }
