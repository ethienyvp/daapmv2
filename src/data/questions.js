// src/data/questions.js
// Banco de 200 questões (100 Verdadeiro ou Falso + 100 Múltipla Escolha)
// Elaboradas exclusivamente a partir do material do notebook e da Verificação Final (Word)

export const QUESTIONS_BANK = [
  // =========================================================================
  // BLOCO 1: 100 QUESTÕES DE VERDADEIRO OU FALSO (IDs 1 a 100)
  // =========================================================================

  // --- MÓDULO DIREITO CIVIL APLICADO (UDS XIV e XV) [IDs 1 a 25] ---
  {
    id: 1,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Os direitos de personalidade previstos nos arts. 11 a 21 do Código Civil abrangem a integridade física, moral e intelectual, incluindo o direito à imagem, nome, honra e privacidade, sendo intransmissíveis e irrenunciáveis.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV): arts. 11 a 21 do Código Civil.'
  },
  {
    id: 2,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Nos limites do art. 20 do Código Civil, independe de autorização do titular da imagem a captação do sujeito, incluindo voz, para fins da administração da justiça ou da manutenção da ordem pública.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV - Uso de Imagem em Ocorrências): regra expressa do art. 20 do CC.'
  },
  {
    id: 3,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'O policial militar pode identificar as pessoas presentes em uma ocorrência para fins de precaução própria contra calúnia, injúria ou difamação, sendo a recusa ao fornecimento de dados sobre a própria identidade uma contravenção penal.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV - Ponto Importante: Podem me filmar em uma ocorrência?).'
  },
  {
    id: 4,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Conforme o art. 28 da Lei de Abuso de Autoridade (Lei nº 13.869/2019), divulgar gravação ou trecho de gravação sem relação com a prova que se pretenda produzir, expondo a intimidade ou ferindo a honra ou imagem do investigado, é punido com detenção de 1 a 4 anos e multa.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV - Aspectos Críticos): art. 28 da Lei nº 13.869/2019.'
  },
  {
    id: 5,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'O Estatuto da Criança e do Adolescente (art. 143, parágrafo único) permite a divulgação das iniciais do nome e sobrenome de adolescente a que se atribua autoria de ato infracional, vedando apenas a fotografia e o nome completo.',
    answer: false,
    explanation: 'Falso. O art. 143, parágrafo único do ECA veda fotografia, referência a nome, apelido, filiação, parentesco, residência e, inclusive, iniciais do nome e sobrenome.'
  },
  {
    id: 6,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Submeter criança ou adolescente sob sua autoridade, guarda ou vigilância a vexame ou a constrangimento constitui crime previsto no art. 232 do ECA, com pena de detenção de seis meses a dois anos.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV): art. 232 do ECA.'
  },
  {
    id: 7,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'De acordo com o POP 100.2, casos de busca e apreensão de bens móveis, prisão civil de devedor de alimentos e condução coercitiva de testemunha são hipóteses regulares de apoio policial a ordens judiciais.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV - Casos para Apoio e Casos que Exigem Planejamento).'
  },
  {
    id: 8,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Ordens judiciais de despejo e reintegração de posse de bens imóveis com risco de conflito coletivo devem ser executadas de imediato pela guarnição de radiopatrulha sem comunicação prévia ao escalão superior.',
    answer: false,
    explanation: 'Falso. Conforme POP 100.2 e Diretriz nº 006/2022 (alterada pela Diretriz nº 017/2025), tais casos exigem comunicação ao superior e planejamento operacional prévio antes da execução.'
  },
  {
    id: 9,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Segundo o art. 212, § 1º do CPC, os atos processuais iniciados antes das 20 horas poderão ser concluídos após esse horário quando o adiamento prejudicar a diligência ou causar grave dano.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV): art. 212, § 1º do CPC.'
  },
  {
    id: 10,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'A Nota de Instrução nº 004/2026-PM/3 trata da padronização de boletins de ocorrência de cumprimento de mandados judiciais na PMPR.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV - Demais Diretrizes): Nota de Instrução nº 004/2026-PM/3.'
  },
  {
    id: 11,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Nos contratos administrativos regidos pela Lei nº 14.133/2021, são cláusulas exorbitantes obrigatórias aquelas que conferem prerrogativas à Administração, como rescisão unilateral, alteração unilateral, fiscalização, aplicação de penalidades e reequilíbrio econômico-financeiro.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV - Eixo 3: Contratos Estatais).'
  },
  {
    id: 12,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Segundo o Código Civil (arts. 104 a 171), vícios de consentimento como erro, dolo ou coação geram nulidade absoluta do negócio jurídico, enquanto a ausência de licitação obrigatória gera mera anulabilidade.',
    answer: false,
    explanation: 'Falso. Os conceitos estão invertidos no material: objeto ilícito, ausência de licitação obrigatória, incompetência/incapacidade e desatendimento à forma prescrita geram NULIDADE; erro, dolo ou coação geram ANULABILIDADE.'
  },
  {
    id: 13,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Um contrato de fornecimento de viaturas celebrado sem licitação obrigatória ou assinado por Comandante de Batalhão sem delegação de competência é considerado nulo.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV - Exemplos Práticos de Nulidade e Anulabilidade).'
  },
  {
    id: 14,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'A simulação nos negócios jurídicos, por caracterizar inexistência do ato válido, induz à nulidade do negócio jurídico.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV): a simulação induz à nulidade.'
  },
  {
    id: 15,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'No planejamento licitatório da Lei nº 14.133/2021, o Documento de Formalização da Demanda (DFD) só seguirá adiante se tiver sido incluído no Plano de Contratações Anual (PCA) no ano anterior.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XIV - Fases do Procedimento Licitatório).'
  },
  {
    id: 16,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'As parcerias reguladas pela Lei Federal nº 13.019/2014 e pelo Decreto Estadual nº 3.513/2016 destinam-se à contratação de empresas privadas que visam exclusivamente ao lucro.',
    answer: false,
    explanation: 'Falso. Conforme o módulo Direito Civil (UD XIV - Distinções), a licitação vincula-se a entidades que visam ao lucro; já os instrumentos do Marco das Parcerias (Lei 13.019/2014) atrelam-se a entidades que buscam interesses comuns e não exclusivamente o lucro.'
  },
  {
    id: 17,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Enquanto a representação exige apenas a expressão de vontade do representante legal (art. 3º do CC), a assistência exige a expressão conjunta do assistido e do assistente (art. 4º do CC).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XV - Representação e Assistência).'
  },
  {
    id: 18,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Em uma ocorrência policial, a autorização para busca domiciliar dada por um adolescente de 17 anos não emancipado exige o aval de seu responsável, ao passo que a autorização de um adolescente de 15 anos ou menos não produz efeito jurídico.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XV - Lembrete Fundamental).'
  },
  {
    id: 19,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Policial militar afastado do serviço por incapacidade sem relação com o trabalho pode permanecer afastado por no máximo 2 anos (reforma proporcional), enquanto nos casos com relação com o trabalho o prazo máximo é de 4 anos (reforma integral).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XV - PM Interditado / Código da PMPR).'
  },
  {
    id: 20,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'No Estado do Paraná, conforme a Lei nº 18.664/2015 e a Resolução SEFA nº 4/2026, condenações judiciais transitadas em julgado contra a Fazenda Pública até R$ 24.782,81 por credor são pagas por Requisição de Pequeno Valor (RPV), e valores acima desse teto seguem por Precatório.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XV - Regime de Precatórios e RPV no Paraná).'
  },
  {
    id: 21,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Segundo o Código Civil, o prazo prescricional geral é de 10 anos (art. 205), o prazo para reparação civil é de 3 anos (art. 206) e o prazo para ações contra a Fazenda Pública é de 5 anos (Decreto Federal nº 20.910/1932).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XV - Prazos Prescricionais).'
  },
  {
    id: 22,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Os bens públicos de uso comum do povo e os de uso especial são inalienáveis (exigindo desafetação anterior para alienação), enquanto os bens públicos dominicais podem ser alienados dependendo de autorização por lei.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XV - Imprescritibilidade e Alienação de Bens Públicos).'
  },
  {
    id: 23,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Conforme o Decreto Estadual nº 10.086/2022, a autorização de uso de bem público é ato precário, unilateral e independente de concorrência, enquanto a concessão é contratual, bilateral e dependente de concorrência.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XV - Outros Institutos sobre Bens Públicos).'
  },
  {
    id: 24,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'Segundo o entendimento do STF no RE nº 878.694, o companheiro em união estável possui direito igual ao do cônjuge casado para fins de divisão hereditária.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XV - Direito Sucessório, Casamento e União Estável).'
  },
  {
    id: 25,
    type: 'vf',
    theme: 'Direito Civil',
    statement: 'O benefício de indenização por morte em serviço previsto na Lei Estadual nº 14.268/2003 (no valor de R$ 300 mil) sujeita-se às regras do art. 1.829 do Código Civil, exigindo escritura pública extrajudicial de partilha, formal de partilha judicial ou alvará judicial de inventário.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Civil (UD XV - Implicações em Ocorrências Policiais das Lides de Herança).'
  },

  // --- MÓDULO DIREITO ADMINISTRATIVO APLICADO (UDS XII e XIII) [IDs 26 a 50] ---
  {
    id: 26,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Os atos administrativos constituem manifestação unilateral de vontade da Administração Pública destinada a produzir efeitos jurídicos imediatos, sempre em conformidade com a lei e o interesse público.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Administrativo (UD XII - Conceitos Iniciais sobre Atos Administrativos).'
  },
  {
    id: 27,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A presunção de legitimidade e veracidade dos atos administrativos lavrados por policiais militares (como auto de infração e boletim de ocorrência) é absoluta (juris et de jure), não podendo ser contestada.',
    answer: false,
    explanation: 'Falso. A presunção de legitimidade e veracidade é relativa (juris tantum), presumindo-se verdadeira até prova em contrário.'
  },
  {
    id: 28,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Declarar falsamente informação em um boletim de ocorrência, além de ferir os princípios da Administração Pública, constitui crime punível por falsidade ideológica.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Administrativo (UD XII - Atributos dos Atos Administrativos).'
  },
  {
    id: 29,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Pelo atributo da imperatividade, o ato administrativo impõe-se ao particular independentemente de sua concordância, como ocorre na ordem de parada em blitz policial.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Administrativo (UD XII - Imperatividade).'
  },
  {
    id: 30,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Falhas nos elementos competência, finalidade e objeto geram nulidade do ato administrativo, enquanto falhas na forma e no motivo geram anulabilidade.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Administrativo (UD XII - Elementos dos Atos Administrativos).'
  },
  {
    id: 31,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Conforme o Tema 485 do STF, o controle externo judicial sobre atos administrativos discricionários pode substituir o mérito administrativo do Comandante, além de avaliar forma, competência e finalidade.',
    answer: false,
    explanation: 'Falso. Conforme o módulo Direito Administrativo (UD XII), a autotutela pode interferir no mérito, mas o controle externo judicial só pode avaliar questões de forma, competência e finalidade.'
  },
  {
    id: 32,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Segundo a Lei Estadual nº 20.656/2021, são atos indelegáveis aqueles relativos à competência exclusiva de autoridade, edição de atos de caráter normativo, decisão de recursos e atos recebidos por delegação (salvo autorização do delegante).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Administrativo (UD XII - Delegação, Descentralização e Desconcentração).'
  },
  {
    id: 33,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A Lei Estadual nº 20.199/2020 admite a terceirização de atividades meramente instrumentais, acessórias ou de apoio, vedando a execução de atividades-fim.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Administrativo (UD XII).'
  },
  {
    id: 34,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Na organização administrativa, a descentralização refere-se à distribuição interna de competências dentro do próprio poder público, enquanto a desconcentração refere-se à transferência para a iniciativa parceira ou contratada.',
    answer: false,
    explanation: 'Falso. Os conceitos estão invertidos no material: descentralização está para a iniciativa parceira/contratada (ou outra pessoa jurídica); desconcentração está para o próprio poder público.'
  },
  {
    id: 35,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Os integrantes da Polícia Militar do Paraná são militares do Estado, não sendo servidores, funcionários ou empregados públicos, sujeitando-se a regime estatutário próprio.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Administrativo (UD XII - E nossos membros?).'
  },
  {
    id: 36,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'O ciclo completo do poder de polícia compõe-se de quatro fases sequenciais: Ordem, Consentimento, Fiscalização e Sanção.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Poderes Administrativos e Poder de Polícia (Ciclo do Poder de Polícia).'
  },
  {
    id: 37,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Na PMPR, a Portaria do Comando-Geral nº 349/2024 trata dos procedimentos de autorização (fase de consentimento do poder de polícia) para realização de grandes eventos no Paraná.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Poderes Administrativos e Poder de Polícia (Segunda Fase: Consentimento).'
  },
  {
    id: 38,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'No ciclo do poder de polícia, a terceira fase (Fiscalização) corresponde, do ponto de vista da PMPR, ao policiamento em si no caráter ordinário de suas ações.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Poderes Administrativos e Poder de Polícia (Terceira Fase: Fiscalização).'
  },
  {
    id: 39,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A revogação extingue ato administrativo válido e legal por motivo de conveniência e oportunidade, produzindo efeitos apenas para o futuro (ex nunc) e respeitando direitos adquiridos.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Poderes Administrativos (Revogação dos Atos Administrativos e Súmula 473 do STF).'
  },
  {
    id: 40,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A convalidação corrige vícios sanáveis relacionados à competência (quando não exclusiva) e à forma (quando não essencial), desde que não cause prejuízo ao interesse público ou a terceiros.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Poderes Administrativos (Convalidação dos Atos Administrativos).'
  },
  {
    id: 41,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'No desvio de poder, o agente público age além dos limites de sua competência legal, enquanto no excesso de poder o agente age dentro da competência, mas controvertendo a finalidade do ato administrativo.',
    answer: false,
    explanation: 'Falso. Módulo Responsabilidade Funcional (UD XIII): no desvio de poder o agente controverte a finalidade; no excesso de poder o agente age além daquilo que lhe é permitido.'
  },
  {
    id: 42,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Na PMPR, a Sindicância é regulamentada pela Portaria do CG nº 338/2006 e o Inquérito Técnico pela Portaria do CG nº 883/2022.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Responsabilidade Funcional (UD XIII - RDE e PMPR).'
  },
  {
    id: 43,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'São causas excludentes da responsabilidade civil objetiva do Estado (art. 37, § 6º, CF): culpa exclusiva da vítima, caso fortuito e força maior, culpa exclusiva de terceiro e excludentes criminais.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Responsabilidade Funcional (UD XIII).'
  },
  {
    id: 44,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Segundo a Lei Estadual nº 20.866/2021, a Segurança Pública deve servir a cinco vetores: proteção de vulnerabilidades, controle da criminalidade violenta, prevenção de desastres, redução de desigualdades e preservação da ordem pública.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Responsabilidade Funcional (UD XIII - Compreendendo os Termos).'
  },
  {
    id: 45,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A absolvição criminal de policial militar por insuficiência de provas impede a sua punição em Processo Administrativo Disciplinar (PAD), mas a absolvição por negativa de autoria ou inexistência do fato não vincula a esfera administrativa.',
    answer: false,
    explanation: 'Falso. É exatamente o oposto: a absolvição por insuficiência de provas NÃO impede a responsabilização administrativa; já a absolvição por negativa de autoria, inexistência do fato ou excludente de ilicitude criminal vincula as demais esferas.'
  },
  {
    id: 46,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A Nova Lei de Organização Básica da PMPR (Lei Estadual nº 22.354/2025) substituiu o antigo Quadro de Oficiais Combatentes pelo Quadro de Oficiais de Estado-Maior (QOEM) e criou o Quadro de Oficiais Especialistas (QOE).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Estrutura Organizacional da PMPR (Reestruturação de Pessoal).'
  },
  {
    id: 47,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A Lei Estadual nº 22.354/2025 fixou o efetivo da Polícia Militar do Paraná em 23.675 policiais militares, sendo 1.736 Oficiais e 21.939 Praças.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Estrutura Organizacional da PMPR (Fixação de Efetivo).'
  },
  {
    id: 48,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'Pela Lei Estadual nº 22.354/2025, o Comandante-Geral possui autonomia para criar, transformar ou extinguir subunidades operacionais e seus desdobramentos, sem necessidade de ato governamental, desde que não resulte despesa.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Estrutura Organizacional da PMPR (Destaques - Autonomia do Comandante-Geral).'
  },
  {
    id: 49,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'A Nova LOB da PMPR (Lei Estadual nº 22.354/2025) retirou a previsão de execução de atividades de defesa civil pela Polícia Militar.',
    answer: false,
    explanation: 'Falso. A Lei nº 22.354/2025 mantém a previsão da execução de atividades de defesa civil pela PMPR, reconhecendo seu papel de apoio em situações de emergência ou calamidade pública.'
  },
  {
    id: 50,
    type: 'vf',
    theme: 'Direito Administrativo',
    statement: 'De acordo com o material da Nova LOB da PMPR, o RISG (Regulamento Interno e dos Serviços Gerais) pode ser estabelecido pelo Comandante-Geral.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Estrutura Organizacional da PMPR (Adequações mais relevantes no Direito Administrativo Institucional).'
  },

  // --- MÓDULO DIREITO CONSTITUCIONAL APLICADO [IDs 51 a 75] ---
  {
    id: 51,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Pelo princípio da vedação ao retrocesso, os Estados não podem retroagir nos direitos e garantias fundamentais conquistados, devendo o profissional de segurança pública atuar como protetor da dignidade da pessoa humana.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Vedação ao Retrocesso).'
  },
  {
    id: 52,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Nos termos da Lei nº 13.060/2014, o uso de arma de fogo é vedado contra pessoa em fuga ou contra veículo que fure bloqueio policial, salvo em hipótese de excludente de ilicitude (risco imediato de morte ou lesão grave).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Direito à Vida - Priorização de instrumentos de menor potencial ofensivo).'
  },
  {
    id: 53,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'O crime de tortura previsto na Lei nº 9.455/1997 é equiparado a crime hediondo, exige dolo específico e pode caracterizar crime militar com a redação do art. 9º, II do Código Penal Militar.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Vedação à Tortura - Art. 5º, III).'
  },
  {
    id: 54,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Conforme o Código de Conduta para os Funcionários Responsáveis pela Aplicação da Lei (ONU), ordens superiores ou circunstâncias excepcionais como instabilidade política interna podem ser invocadas como justificativa para atos de tortura.',
    answer: false,
    explanation: 'Falso. O Código de Conduta da ONU proíbe expressamente invocar ordens superiores ou circunstâncias excepcionais como justificativa para tortura.'
  },
  {
    id: 55,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'A prisão ilegal será imediatamente relaxada pela autoridade judiciária (art. 5º, LXV, CF), instituto que não se confunde com a liberdade provisória (art. 5º, LXVI, CF).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Art. 5º, LXV e LXVI).'
  },
  {
    id: 56,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'A denúncia anônima é admitida na atividade policial como notícia inqualificada para iniciar averiguações preliminares, conforme jurisprudência consolidada do STJ (HC 563.465-SC e HC 525.799-RS).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Vedação do Anonimato e a figura do informante ou testemunha sigilosa).'
  },
  {
    id: 57,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Acesso a dados e imagens de aparelho celular encontrado abandonado no local do crime é permitido pela jurisprudência (STJ REsp 1.782.386/RJ e STF RE 1.042.075), ao passo que no celular apreendido com preso em flagrante exige-se ordem judicial ou consentimento do possuidor.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Acesso a celular de preso ou suspeito).'
  },
  {
    id: 58,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'O conceito constitucional de "casa" (art. 5º, XI, CF c/c art. 150, § 4º, CP) abrange qualquer compartimento habitado, aposento ocupado de habitação coletiva (como quarto de hotel ou motel) e compartimento não aberto ao público onde alguém exerce profissão ou atividade.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Inviolabilidade Domiciliar - Art. 5º, XI).'
  },
  {
    id: 59,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Segundo o STJ (AgRg no HC 1.021.261/MG, 2026), crimes ocorridos fora da casa, por si sós, não autorizam a busca domiciliar sem mandado se não houver algum elemento de conexão a vincular a casa à prática delitiva.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Tome Nota - Crimes ocorridos fora da casa, STJ 2026).'
  },
  {
    id: 60,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'De acordo com o STJ (AgRg no RHC 233.346/AL, 2026), a existência de Termo de Autorização de Busca Domiciliar assinado pelo morador na presença de testemunha confere validade ao consentimento, não sendo invalidado pela recusa posterior em assinar documentos na delegacia.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Tome Nota - Importância da autorização por escrito, STJ 2026).'
  },
  {
    id: 61,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'A gravação ambiental clandestina realizada por policial militar com suspeito de crime em conversa informal, na qual este confessa o ilícito sem advertência do direito ao silêncio, é inadmitida como prova pelo STF (HC 80.949/RJ e Recl. 33.711/SP).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Direito ao Sigilo - Gravação ambiental realizada por PM).'
  },
  {
    id: 62,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Para o STJ (HC 839.065-GO, 2025), a ausência da advertência do direito ao silêncio ("Aviso de Miranda") gera nulidade absoluta automática, dispensando a demonstração de prejuízo concreto.',
    answer: false,
    explanation: 'Falso. Para o STJ, a falta do Aviso de Miranda não é causa de nulidade absoluta; deve o interessado demonstrar o prejuízo concreto da omissão.'
  },
  {
    id: 63,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'A inviolabilidade do escritório ou local de trabalho do advogado (art. 7º, II do Estatuto da OAB) é absoluta, não podendo sofrer busca e apreensão em nenhuma hipótese.',
    answer: false,
    explanation: 'Falso. Módulo Direitos Fundamentais (Advogado): a inviolabilidade do seu local de trabalho também não é absoluta.'
  },
  {
    id: 64,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Conforme a Resolução CNMP nº 279/2023, o controle externo da atividade policial exercido pelo Ministério Público abrange também as Guardas Municipais e inclui o acompanhamento da letalidade e vitimização de policiais.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Ministério Público - Controle Externo da Atividade Policial).'
  },
  {
    id: 65,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Pelo princípio da imperatividade da norma constitucional, a Constituição não é mera carta de intenções, possuindo força normativa obrigatória mesmo em suas normas programáticas.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Princípios de Hermenêutica Constitucional (Princípio da Imperatividade da Norma Constitucional).'
  },
  {
    id: 66,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'No controle difuso de constitucionalidade, a decisão é proferida por qualquer juiz ou tribunal, em caso concreto, produzindo como regra efeitos inter partes.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Princípios de Hermenêutica Constitucional (Princípio da Supremacia Constitucional).'
  },
  {
    id: 67,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Na organização político-administrativa do Brasil (art. 18, CF), a União, os Estados, o Distrito Federal e os Municípios são entes soberanos dotados de direito de secessão.',
    answer: false,
    explanation: 'Falso. Soberana é apenas a República Federativa do Brasil (art. 1º, I); os entes federativos são AUTÔNOMOS (não independentes nem soberanos) e a união é indissolúvel, vedada a secessão.'
  },
  {
    id: 68,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Os cinco fundamentos da República Federativa do Brasil (art. 1º, CF) são: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo político.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Fundamentos da República Federativa do Brasil (Art. 1º, CF).'
  },
  {
    id: 69,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'A Polícia Rodoviária Federal possui atribuição constitucional para lavrar Termo Circunstanciado de Ocorrência (TCO), conforme decidiu o STF na ADI 6.245, por entender que o TCO não tem natureza investigativa.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Federalismo e Competência Legislativa (Polícia Rodoviária Federal - ADI 6245).'
  },
  {
    id: 70,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Compete à Justiça Militar estadual julgar os militares dos Estados nos crimes militares definidos em lei, cabendo ao Tribunal do Júri o julgamento quando o crime for doloso contra a vida cometido contra civil.',
    answer: true,
    explanation: 'Verdadeiro. Art. 125, § 4º da CF/88.'
  },
  {
    id: 71,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'No Estado do Paraná, o Corpo de Bombeiros Militar permanece organicamente subordinado à estrutura da Polícia Militar.',
    answer: false,
    explanation: 'Falso. Conforme o módulo Federalismo e Competência Legislativa (Estados), no Paraná o Corpo de Bombeiros Militar recentemente desvinculou-se da PM.'
  },
  {
    id: 72,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'Nos termos do art. 8º da Lei nº 13.022/2014, municípios limítrofes podem, mediante consórcio público, utilizar reciprocamente os serviços da Guarda Municipal de maneira compartilhada.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Federalismo e Competência Legislativa (Municípios - Guardas Municipais).'
  },
  {
    id: 73,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'O Supremo Tribunal Federal reconheceu a aplicabilidade da Lei do Racismo (Lei nº 7.716/89) às condutas de homofobia e transfobia (ADO 26), com base no mandado constitucional de criminalização do art. 5º, XLI da CF.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Princípios de Hermenêutica Constitucional (Princípio da Máxima Efetividade - ADO 26).'
  },
  {
    id: 74,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'A condução coercitiva de indiciado ou réu para interrogatório foi declarada incompatível com a Constituição Federal pelo STF (ADPF 395), em respeito ao direito à não autoincriminação (art. 5º, LXIII, CF).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Princípios de Hermenêutica Constitucional (ADPF 395).'
  },
  {
    id: 75,
    type: 'vf',
    theme: 'Direito Constitucional',
    statement: 'O princípio da concordância prática (ou harmonização) orienta a solução de colisões entre direitos fundamentais no caso concreto, buscando compatibilizá-los sem o sacrifício total de nenhum deles.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Princípios de Hermenêutica Constitucional.'
  },

  // --- MÓDULO DIREITO PENAL E PROCESSO PENAL [IDs 76 a 100] ---
  {
    id: 76,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Na tipificação penal durante a ocorrência policial, o policial militar não interpreta abstratamente a dogmática penal, mas identifica as elementares objetivas do tipo no caso concreto.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (1.1 Identificação do tipo penal na ocorrência).'
  },
  {
    id: 77,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A omissão imprópria (art. 13, § 2º do Código Penal) responsabiliza penalmente o policial militar que, tendo o dever legal de agir para evitar o resultado lesivo e podendo fazê-lo, omite-se.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (1.3 Responsabilidade penal do policial - art. 13, § 2º, CP).'
  },
  {
    id: 78,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Enquanto no flagrante esperado a polícia apenas aguarda a prática delitiva sem induzir o agente (sendo prisão válida), no flagrante preparado há provocação policial que torna impossível a consumação (Súmula 145 do STF).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (2.2 Modalidades de flagrante).'
  },
  {
    id: 79,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'De acordo com a Súmula Vinculante 11 do STF, o uso de algemas é lícito apenas em casos de resistência e de fundado receio de fuga ou de perigo à integridade física própria ou alheia, justificada a excepcionalidade por escrito.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (2.3 Procedimentos obrigatórios - SV 11 STF).'
  },
  {
    id: 80,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'No controle judicial da prisão em flagrante, o relaxamento ocorre quando a prisão é ilegal, enquanto a liberdade provisória é concedida quando a prisão é legal, mas desnecessária a manutenção da custódia.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (2.4 Controle judicial do flagrante).'
  },
  {
    id: 81,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Conforme o art. 158-B do CPP, as 10 fases da cadeia de custódia são: reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (4.2 Fases legais da cadeia de custódia).'
  },
  {
    id: 82,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A Diretriz nº 008/2024 – PMPR disciplina a aplicação prática da cadeia de custódia na Polícia Militar do Paraná, definindo a responsabilidade do primeiro interventor, o lacre e o controle do trânsito da prova.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (4.3 Aplicação prática na PMPR).'
  },
  {
    id: 83,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'No âmbito da Lei Maria da Penha (Lei nº 11.340/2006), o descumprimento de medida protetiva de urgência (art. 24-A) autoriza a prisão em flagrante pela Polícia Militar, observando-se proporcionalidade, registro detalhado e proteção da vítima.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (5.2 Atuação da PM).'
  },
  {
    id: 84,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A audiência de custódia, prevista no art. 310 do CPP e na Resolução CNJ nº 213/2015, tem como finalidades o controle da legalidade da prisão, a prevenção de tortura e a avaliação da necessidade de medida cautelar.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (5.3 Audiência de Custódia).'
  },
  {
    id: 85,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Na Lei de Tortura (Lei nº 9.455/1997), a pressão psicológica intensa imposta ao preso jamais configura sofrimento mental para fins de tipificação penal.',
    answer: false,
    explanation: 'Falso. A Lei nº 9.455/1997 tipifica expressamente o constrangimento mediante violência ou grave ameaça causando sofrimento físico OU mental.'
  },
  {
    id: 86,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Na Lei de Abuso de Autoridade (Lei nº 13.869/2019), a divergência na interpretação de lei ou na avaliação de fatos e provas não configura crime de abuso de autoridade (art. 1º, § 2º).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (6.3 Lei Federal nº 13.869/2019).'
  },
  {
    id: 87,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'As modalidades clássicas de flagrante previstas no Código de Processo Penal (art. 302) são o flagrante próprio, o flagrante impróprio e o flagrante presumido.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (2.2 Modalidades de flagrante).'
  },
  {
    id: 88,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'No flagrante forjado, o policial cria artificialmente provas de um crime inexistente, tratando-se de conduta ilícita que invalida a prisão e responsabiliza o agente.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (2.2 Modalidades de flagrante).'
  },
  {
    id: 89,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A filmagem e o registro formal do consentimento do morador funcionam como mecanismos de segurança jurídica para comprovar a voluntariedade do ingresso domiciliar sem mandado.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (3.5 Consentimento do morador).'
  },
  {
    id: 90,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'De acordo com o Tema 280 do STF, o ônus argumentativo de comprovar a existência de fundadas razões para o ingresso domiciliar sem mandado recai sobre o Estado.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (3.4 Ingresso domiciliar sem mandado).'
  },
  {
    id: 91,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A Diretriz PMPR nº 003/2025 é referência normativa interna da Corporação relacionada ao atendimento de ocorrências envolvendo medidas protetivas e violência doméstica.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (5.1 Medidas Protetivas - Referência sobre Diretriz PMPR nº 003/2025).'
  },
  {
    id: 92,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A omissão de comunicação imediata da prisão em flagrante à autoridade judiciária e à família do preso pode configurar crime previsto na Lei de Abuso de Autoridade (Lei nº 13.869/2019).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (6.3 Lei de Abuso de Autoridade - Possíveis enquadramentos).'
  },
  {
    id: 93,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Entre os crimes recorrentes analisados na tipificação operacional estão a concussão (art. 316 CP), a corrupção passiva (art. 317 CP) e a receptação (art. 180 CP).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (1.1 Identificação do tipo penal na ocorrência).'
  },
  {
    id: 94,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'O reconhecimento da existência de causa excludente de ilicitude na esfera penal vincula as demais instâncias, afastando a responsabilização administrativa e civil pelo mesmo fato.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Responsabilidade Funcional (UD XIII - Independência e Exceções; Lei nº 13.869/2019).'
  },
  {
    id: 95,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A ausência de narrativa coesa e a contradição entre os relatos dos policiais quanto à forma de entrada na residência (ora alegando consentimento, ora fuga) levam à nulidade da prova pelo STJ (AgRg no AREsp 3.199.356/AM, 2026).',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Tome Nota - Ausência de narrativa coesa, STJ 2026).'
  },
  {
    id: 96,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Segundo o STJ, quando a redação do Boletim de Ocorrência deixa dúvida se os policiais avistaram o material ilícito de fora da residência ou somente após entrarem nela, a dúvida é resolvida em favor do réu, considerando-se ilícita a prova.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Tome Nota - Registre adequadamente a sua ocorrência).'
  },
  {
    id: 97,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'Para fins penais (art. 22, § 1º, III da Lei nº 13.869/2019), configura abuso de autoridade cumprir mandado de busca e apreensão domiciliar após as 21 horas ou antes das 5 horas.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Inviolabilidade Domiciliar - Art. 22, III da Lei nº 13.869/2019).'
  },
  {
    id: 98,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A cadeia de custódia aplica-se aos vestígios materiais em geral, incluindo drogas, armas de fogo e aparelhos celulares apreendidos na ocorrência.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direito Penal e Processual Penal (4.3 Aplicação prática na PMPR - Pontos críticos).'
  },
  {
    id: 99,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'O Oficial de Polícia Militar que se omite diante da prática de tortura quando tinha o dever de evitá-la ou apurá-la incorre em responsabilidade prevista na Lei nº 9.455/1997.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Vedação à Tortura - Omissão do oficial gera responsabilidade).'
  },
  {
    id: 100,
    type: 'vf',
    theme: 'Penal e Processo Penal',
    statement: 'A utilização de prova obtida por interceptação telefônica autorizada judicialmente no processo penal pode ser compartilhada com o Processo Administrativo Disciplinar (PAD) como prova emprestada.',
    answer: true,
    explanation: 'Verdadeiro. Módulo Direitos Fundamentais (Direito ao Sigilo - Utilização no processo administrativo: prova emprestada).'
  },

  // =========================================================================
  // BLOCO 2: 100 QUESTÕES DE MÚLTIPLA ESCOLHA (IDs 101 a 200)
  // =========================================================================

  // --- MÓDULO DIREITO CIVIL APLICADO (UDS XIV e XV) [IDs 101 a 125] ---
  {
    id: 101,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Nos termos do art. 20 do Código Civil e do módulo de Direito Civil Aplicado, a captação de imagem e voz em ocorrência policial independe de autorização do titular quando destinada a:',
    options: [
      'Divulgação em redes sociais pessoais dos policiais para promoção institucional.',
      'Administração da justiça ou manutenção da ordem pública.',
      'Exposição pública de detidos à imprensa local.',
      'Compartilhamento irrestrito em grupos de mensagens.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 20 do Código Civil: administração da justiça ou manutenção da ordem pública.'
  },
  {
    id: 102,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'A divulgação de imagem ou documento de procedimento policial relativo a criança ou adolescente a que se atribua ato infracional viola expressamente:',
    options: [
      'Apenas o regulamento interno de trânsito.',
      'Os arts. 143 e 247 do Estatuto da Criança e do Adolescente (ECA).',
      'Exclusivamente o Código Comercial.',
      'A Lei de Execuções Fiscais.'
    ],
    answer: 1,
    explanation: 'Correta: B. Arts. 143 e 247 do ECA vedam a identificação e divulgação de atos policiais relativos a adolescentes infratores.'
  },
  {
    id: 103,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Conforme o art. 212 do Código de Processo Civil (CPC), os atos processuais (como citações, intimações e mandados civis) são realizados, como regra geral:',
    options: [
      'Em qualquer dia e horário, inclusive madrugada.',
      'Em dias úteis, das 6 às 20 horas.',
      'Apenas aos sábados e domingos, das 8 às 18 horas.',
      'Exclusivamente no período noturno após as 21 horas.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 212, caput do CPC: dias úteis, das 6 às 20 horas.'
  },
  {
    id: 104,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Segundo o POP 100.2 (Apoio a Ordens Judiciais Civis), qual procedimento deve ser realizado ANTES de qualquer intervenção no imóvel?',
    options: [
      'Arrombar imediatamente o portão para evitar fuga.',
      'Verificar a carteira funcional do Oficial de Justiça e conferir os dados do mandado (partes, objeto, prazo e autoridade expedidora).',
      'Assumir a leitura do mandado no lugar do Oficial de Justiça.',
      'Recolher bens móveis do interior da residência.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direito Civil (UD XIV - POP 100.2).'
  },
  {
    id: 105,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Qual ato normativo da PMPR regula a atuação da tropa em apoio aos Oficiais de Justiça em conflitos fundiários coletivos e não coletivos, urbanos ou rurais?',
    options: [
      'Diretriz nº 006/2022 (alterada pela Diretriz nº 017/2025).',
      'Portaria CG nº 338/2006.',
      'Resolução SEFA nº 4/2026.',
      'Portaria CG nº 883/2022.'
    ],
    answer: 0,
    explanation: 'Correta: A. Diretriz nº 006/2022, alterada pela Diretriz nº 017/2025.'
  },
  {
    id: 106,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Qual é a ordem sequencial correta das fases preparatórias de uma licitação na Lei nº 14.133/2021?',
    options: [
      'Edital -> Contrato -> ETP -> PCA.',
      'PCA -> DFD -> ETP -> TR/Edital -> Habilitação/Julgamento/Homologação -> Adjudicação e Contrato.',
      'Adjudicação -> TR -> DFD -> PCA.',
      'Contrato -> Homologação -> ETP -> DFD.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direito Civil (UD XIV - Fases do Procedimento Licitatório).'
  },
  {
    id: 107,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Na Lei nº 14.133/2021, o documento que precede o Termo de Referência (TR) e tem por finalidade estudar as soluções disponíveis no mercado é o:',
    options: [
      'Estudo Técnico Preliminar (ETP).',
      'Termo de Adjudicação.',
      'Boletim de Ocorrência Unificado.',
      'Auto de Infração.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Civil (UD XIV): ETP precede o TR.'
  },
  {
    id: 108,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'No âmbito estadual do Paraná, a Lei Federal nº 14.133/2021 (Nova Lei de Licitações e Contratos) é regulamentada pelo:',
    options: [
      'Decreto Estadual nº 10.086/2022.',
      'Decreto Federal nº 20.910/1932.',
      'Decreto Estadual nº 7.339/2010.',
      'Decreto nº 678/1992.'
    ],
    answer: 0,
    explanation: 'Correta: A. Decreto Estadual nº 10.086/2022.'
  },
  {
    id: 109,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Assinale a alternativa que apresenta uma causa de ANULABILIDADE (e não de nulidade absoluta) nos negócios jurídicos conforme os arts. 104 a 171 do Código Civil:',
    options: [
      'Objeto ilícito.',
      'Vícios de consentimento, como erro, dolo ou coação.',
      'Ausência de licitação obrigatória.',
      'Simulação.'
    ],
    answer: 1,
    explanation: 'Correta: B. Erro, dolo ou coação geram anulabilidade.'
  },
  {
    id: 110,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'A Lei Federal nº 13.019/2014 e o Decreto Estadual nº 3.513/2016 estabelecem o marco regulatório para:',
    options: [
      'Prisões em flagrante por crimes militares.',
      'Parcerias na segurança pública (acordos de cooperação, cessões, doações) com entidades que buscam interesses comuns e não exclusivamente o lucro.',
      'Aplicação de sanções disciplinares no RDE.',
      'Interceptações telefônicas e telemáticas.'
    ],
    answer: 1,
    explanation: 'Correta: B. Marco Regulatório das Parcerias na Segurança Pública.'
  },
  {
    id: 111,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'No Direito Civil (arts. 3º e 4º do CC), a distinção entre representação e assistência consiste no fato de que:',
    options: [
      'A representação exige expressão conjunta; a assistência exige apenas a vontade do menor.',
      'A representação substitui a vontade do absolutamente incapaz (exigindo só a vontade do representante), enquanto a assistência complementa a vontade do relativamente incapaz (exigindo expressão conjunta).',
      'Ambas se aplicam apenas a pessoas emancipadas.',
      'Não há diferença jurídica entre representação e assistência.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direito Civil (UD XV - Representação e Assistência).'
  },
  {
    id: 112,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Em caso de dano causado a terceiros por menor sob tutela ou curatela (art. 932 do Código Civil), a responsabilidade civil dos tutores e curadores é:',
    options: [
      'Inexistente em qualquer hipótese.',
      'Civilmente imputável aos tutores e curadores pelos danos causados pelos representados.',
      'Exclusiva da Polícia Militar.',
      'Afastada pela emancipação do tutor.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 932 do CC.'
  },
  {
    id: 113,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'No Estado do Paraná, conforme a Lei nº 18.664/2015 e a Resolução SEFA nº 4/2026, o pagamento judicial transitado em julgado contra a Fazenda Pública acima de R$ 24.782,81 por credor realiza-se por meio de:',
    options: [
      'Requisição de Pequeno Valor (RPV) em 60 dias.',
      'Precatório judicial.',
      'Ordenação regular de despesa contratual.',
      'Pagamento em espécie pelo Comandante da Unidade.'
    ],
    answer: 1,
    explanation: 'Correta: B. Acima de R$ 24.782,81 por credor no PR segue o regime de precatório.'
  },
  {
    id: 114,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'O prazo prescricional para a pretensão de reparação civil previsto no art. 206 do Código Civil é de:',
    options: [
      '1 ano.',
      '3 anos.',
      '5 anos.',
      '10 anos.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 206 do CC: 3 anos para reparação civil.'
  },
  {
    id: 115,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Quanto ao prazo prescricional de ações indenizatórias contra a Fazenda Pública (União, Estados e Municípios), o Decreto Federal nº 20.910/1932 estabelece o prazo de:',
    options: [
      '2 anos.',
      '3 anos.',
      '5 anos.',
      '10 anos.'
    ],
    answer: 2,
    explanation: 'Correta: C. Decreto Federal nº 20.910/1932: prazo de 5 anos.'
  },
  {
    id: 116,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Sobre os bens públicos (art. 102 do CC e arts. 183, § 3º e 191 da CF), é CORRETO afirmar que:',
    options: [
      'Estão sujeitos à aquisição por usucapião após 15 anos de posse mansa.',
      'Não estão sujeitos a usucapião e as ações de reintegração de posse para retomada de bens públicos são imprescritíveis.',
      'Bens de uso comum do povo podem ser vendidos diretamente sem desafetação.',
      'Bens dominicais são absolutamente inalienáveis mesmo com autorização legal.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direito Civil (UD XV - Imprescritibilidade de bens públicos).'
  },
  {
    id: 117,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'De acordo com a tabela de institutos sobre bens públicos (Decreto Estadual nº 10.086/2022), a PERMISSÃO caracteriza-se por ser:',
    options: [
      'Precária, unilateral e independente de concorrência.',
      'Precária, bilateral e dependente de concorrência.',
      'Contratual, bilateral e independente de concorrência.',
      'Definitiva e irrevogável.'
    ],
    answer: 1,
    explanation: 'Correta: B. Quadro comparativo do Módulo Direito Civil (UD XV): Permissão = precária, bilateral, mas dependente de concorrência.'
  },
  {
    id: 118,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Conforme a Lei Estadual nº 14.268/2003 (indenização por morte ou invalidez das forças de segurança do Paraná), o benefício em caso de morte é no valor de:',
    options: [
      'R$ 100 mil.',
      'R$ 200 mil.',
      'R$ 300 mil.',
      'R$ 500 mil.'
    ],
    answer: 2,
    explanation: 'Correta: C. Benefício de R$ 300 mil em casos de morte (Lei Estadual nº 14.268/2003).'
  },
  {
    id: 119,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'No atendimento policial a conflitos familiares decorrentes de guarda compartilhada (Lei nº 13.058/2014), o descumprimento de decisão judicial pode configurar o crime previsto no:',
    options: [
      'Art. 359 do Código Penal.',
      'Art. 155 do Código Penal.',
      'Art. 166 do Código Penal Militar.',
      'Art. 28 da Lei de Abuso de Autoridade.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Civil (UD XV): Guarda compartilhada (Lei 13.058/2014) e descumprimento judicial (art. 359 do CP).'
  },
  {
    id: 120,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'No apoio a ordens judiciais civis (POP 100.2), qual das situações abaixo NÃO exige planejamento operacional prévio como regra, podendo receber apoio ordinário?',
    options: [
      'Despejo coletivo.',
      'Reintegração de posse de bem imóvel com conflito fundiário.',
      'Afastamento do lar (medida protetiva) ou entrega de menor por determinação judicial.',
      'Ações que envolvam grande número de pessoas.'
    ],
    answer: 2,
    explanation: 'Correta: C. Módulo Direito Civil (UD XIV - Casos para Apoio vs Casos que Exigem Planejamento).'
  },
  {
    id: 121,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'A responsabilidade civil do agente público em ação regressiva movida pelo Estado (art. 37, § 6º, CF) exige a comprovação de:',
    options: [
      'Mero nexo causal, independentemente de culpa.',
      'Dolo ou culpa estrita (imprudência, imperícia ou negligência).',
      'Condenação prévia no Tribunal do Júri.',
      'Autorização legislativa da Assembleia.'
    ],
    answer: 1,
    explanation: 'Correta: B. Responsabilidade subjetiva do agente no regresso (dolo ou culpa estrita).'
  },
  {
    id: 122,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'O conjunto normativo que impõe ao policial militar o dever de respeitar a imagem das pessoas envolvidas em ocorrências é formado por:',
    options: [
      'Código Civil (arts. 11 a 21 e 186-187), LGPD (Lei nº 13.709/2018) e Lei de Abuso de Autoridade (Lei nº 13.869/2019).',
      'Apenas pelo Código de Trânsito Brasileiro.',
      'Exclusivamente pela Lei de Execuções Penais.',
      'Apenas pelo Regimento Interno da Assembleia Legislativa.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Civil (UD XIV - O Amparo Legal).'
  },
  {
    id: 123,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Segundo o art. 247 do ECA, divulgar sem autorização devida, por qualquer meio de comunicação, nome, ato ou documento de procedimento policial relativo a adolescente a que se atribua ato infracional sujeita o infrator a:',
    options: [
      'Pena de reclusão de 10 a 20 anos.',
      'Multa de três a vinte salários de referência, aplicando-se o dobro em caso de reincidência.',
      'Advertência verbal apenas.',
      'Perda imediata da nacionalidade.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 247 do ECA.'
  },
  {
    id: 124,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Para a interdição judicial de pessoas naturais (arts. 747 e ss. do CPC), o procedimento exige:',
    options: [
      'Apenas requerimento administrativo na delegacia.',
      'Procedimento judicial com participação do Ministério Público, oitiva do interditando, perícia e sentença com efeitos jurídicos.',
      'Decisão unilateral do Comandante do Batalhão.',
      'Aprovação em audiência pública municipal.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direito Civil (UD XV - Formas de interdição das pessoas naturais).'
  },
  {
    id: 125,
    type: 'mc',
    theme: 'Direito Civil',
    statement: 'Na distinção entre RPV, Precatório e Ordenação Regular de Despesa apresentada no módulo de Direito Civil, a Ordenação Regular caracteriza-se por:',
    options: [
      'Exigir processo judicial transitado em julgado.',
      'Ser limitada a R$ 24.782,81 por credor.',
      'Não precisar de processo judicial, vinculando-se ao contrato público e à realização do serviço/entrega.',
      'Ser autorizada exclusivamente por ordem do Tribunal de Justiça.'
    ],
    answer: 2,
    explanation: 'Correta: C. Módulo Direito Civil (UD XV - Não Confunda: RPV, Precatório e Ordenação Regular).'
  },

  // --- MÓDULO DIREITO ADMINISTRATIVO APLICADO (UDS XII e XIII) [IDs 126 a 150] ---
  {
    id: 126,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'São atributos clássicos dos atos administrativos estudados na Unidade Didática XII:',
    options: [
      'Presunção de legitimidade/veracidade, imperatividade, tipicidade e autoexecutoriedade.',
      'Irrevogabilidade, imprescritibilidade e soberania.',
      'Bilateralidade, onerosidade e comutatividade.',
      'Subordinação, fardamento e acatamento.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Administrativo (UD XII - Atributos dos Atos Administrativos).'
  },
  {
    id: 127,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Sobre os elementos dos atos administrativos e seus vícios, assinale a alternativa CORRETA:',
    options: [
      'Falha na competência e na finalidade geram mera anulabilidade.',
      'Falha na forma e no motivo geram anulabilidade, sendo passíveis de convalidação.',
      'Atos nulos podem ser convalidados livremente pelo superior hierárquico.',
      'O objeto do ato administrativo pode ser ilícito se houver urgência.'
    ],
    answer: 1,
    explanation: 'Correta: B. Falha na forma e no motivo geram anulabilidade (passíveis de conserto/convalidação).'
  },
  {
    id: 128,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'De acordo com a Súmula 473 do STF, a Administração Pública pode:',
    options: [
      'Revogar atos ilegais com efeitos ex tunc.',
      'Anular seus próprios atos, quando eivados de vícios que os tornam ilegais, ou revogá-los, por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos, e ressalvada, em todos os casos, a apreciação judicial.',
      'Convalidar atos com desvio de finalidade.',
      'Impedir a apreciação judicial de seus atos revogados.'
    ],
    answer: 1,
    explanation: 'Correta: B. Enunciado da Súmula 473 do STF.'
  },
  {
    id: 129,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Qual ato normativo estadual estabelece a reestruturação administrativa do Estado do Paraná e o Regulamento da Secretaria da Segurança Pública (SESP), à qual a PMPR é vinculada?',
    options: [
      'Lei Estadual nº 21.352/2023 e Decreto Estadual nº 8.301/2024.',
      'Lei Estadual nº 14.268/2003.',
      'Lei Federal nº 9.296/1996.',
      'Decreto Federal nº 678/1992.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Administrativo (UD XII - A PMPR).'
  },
  {
    id: 130,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Constituem a formatação do regime estatutário e normativo da PMPR, segundo a UD XII:',
    options: [
      'CF, Decreto-Lei nº 667/1969, Lei Federal nº 14.751/2023, Constituição Estadual, Lei Estadual nº 1.943/1954, Lei Estadual nº 22.354/2025 e Decreto Estadual nº 7.339/2010.',
      'Apenas a Consolidação das Leis do Trabalho (CLT).',
      'Exclusivamente o Código Civil e o Código Comercial.',
      'Somente o Código de Defesa do Consumidor.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Administrativo (UD XII - Arquitetura constitucional e normativa).'
  },
  {
    id: 131,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'No ciclo do poder de polícia, a emissão de normas de trânsito, portarias sobre funcionamento de estabelecimentos e decretos de restrição de horários corresponde à fase de:',
    options: [
      'Ordem.',
      'Consentimento.',
      'Fiscalização.',
      'Sanção.'
    ],
    answer: 0,
    explanation: 'Correta: A. Primeira fase do ciclo do poder de polícia: Ordem.'
  },
  {
    id: 132,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Na segunda fase do ciclo do poder de polícia (Consentimento), o ato administrativo vinculado que reconhece um direito preexistente do particular denomina-se:',
    options: [
      'Autorização.',
      'Permissão.',
      'Licenciamento.',
      'Interdição.'
    ],
    answer: 2,
    explanation: 'Correta: C. Módulo Poderes Administrativos (Consentimento): Licenciamento = ato vinculado que reconhece direito preexistente.'
  },
  {
    id: 133,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Quanto à distinção entre Poder de Polícia Geral e Poder de Polícia Especial, assinale a opção CORRETA:',
    options: [
      'A polícia ambiental e a fiscalização de armas são exemplos de poder de polícia geral.',
      'O poder de polícia geral tem aplicação ampla sobre toda a coletividade (ex: preservação da ordem), enquanto o poder de polícia especial incide sobre setores específicos (ex: polícia ambiental, edificações, agências reguladoras).',
      'A PMPR é proibida de atuar no poder de polícia geral.',
      'O poder de polícia especial dispensa previsão legal.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Poderes Administrativos (Poder de Polícia Geral vs Especial).'
  },
  {
    id: 134,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'A revogação de um ato administrativo válido pode ser praticada:',
    options: [
      'Pela autoridade que praticou o ato ou por seu superior hierárquico (Teoria dos Poderes Implícitos), produzindo efeitos ex nunc.',
      'Apenas pelo Poder Judiciário, com efeitos ex tunc.',
      'Contra atos vinculados e direitos adquiridos.',
      'Contra certidões e declarações enunciativas.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Poderes Administrativos (Revogação dos Atos Administrativos).'
  },
  {
    id: 135,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Sobre os vícios na atuação do agente público, ocorre DESVIO DE PODER quando:',
    options: [
      'O agente público age além dos limites de sua competência legal.',
      'O agente público age dentro de sua competência, mas controvertendo a finalidade pública do ato administrativo.',
      'O agente cumpre estritamente a finalidade legal.',
      'Há caso fortuito ou força maior.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Responsabilidade Funcional (UD XIII - Vícios na Atuação do Agente Público).'
  },
  {
    id: 136,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'A responsabilidade civil objetiva do Estado (art. 37, § 6º, CF) exige a demonstração dos seguintes elementos:',
    options: [
      'Conduta, dano e nexo causal (dispensando a comprovação de culpa do Estado).',
      'Dolo específico, conduta e trânsito em julgado penal.',
      'Culpa grave do Governador e dano moral.',
      'Apenas o dano, mesmo sem nexo causal.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Responsabilidade Funcional (UD XIII).'
  },
  {
    id: 137,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'A absolvição criminal de policial militar vincula obrigatoriamente as esferas civil e administrativa APENAS quando fundamentada em:',
    options: [
      'Insuficiência de provas.',
      'Negativa de autoria, inexistência do fato ou reconhecimento de excludente de ilicitude penal.',
      'Prescrição da pretensão punitiva.',
      'Perdão judicial.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Responsabilidade Funcional (UD XIII - Independência e Exceções).'
  },
  {
    id: 138,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'A Nova Lei de Organização Básica da PMPR (Lei Estadual nº 22.354/2025) compatibilizou a estrutura da Corporação com a Lei Orgânica Nacional das Polícias Militares, que é a:',
    options: [
      'Lei Federal nº 14.751/2023.',
      'Lei Federal nº 13.060/2014.',
      'Lei Federal nº 9.455/1997.',
      'Lei Federal nº 12.965/2014.'
    ],
    answer: 0,
    explanation: 'Correta: A. Lei Federal nº 14.751/2023.'
  },
  {
    id: 139,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Na estrutura organizacional da PMPR prevista na Lei Estadual nº 22.354/2025, os órgãos dividem-se em:',
    options: [
      'Órgãos de Direção e Correição, Órgãos de Assessoramento, Órgãos de Apoio e Órgãos de Execução.',
      'Apenas Comando-Geral e Batalhões.',
      'Autarquias, Fundações e Empresas Públicas.',
      'Secretarias Municipais e Comarcas.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Estrutura Organizacional da PMPR (Estrutura Organizacional).'
  },
  {
    id: 140,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'De acordo com a reestruturação de pessoal trazida pela Lei Estadual nº 22.354/2025, as praças da PMPR passam a compor o:',
    options: [
      'Quadro de Praças (QP).',
      'Quadro de Oficiais Especialistas (QOE).',
      'Quadro de Servidores Civis.',
      'Quadro de Oficiais de Estado-Maior (QOEM).'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Estrutura Organizacional da PMPR (Reestruturação de Pessoal).'
  },
  {
    id: 141,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Um exemplo prático de DESCONCENTRAÇÃO administrativa apresentado na Unidade Didática XII é:',
    options: [
      'A contratação de empresa privada para limpeza predial.',
      'A punição aplicada pelo Comandante de Destacamento Policial Militar aos soldados sob sua alçada, distribuindo competência dentro do próprio poder público.',
      'A concessão de rodovia a concessionária privada.',
      'A celebração de convênio com organização não governamental.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direito Administrativo (UD XII - Exemplos práticos de desconcentração).'
  },
  {
    id: 142,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'A Portaria do Comando-Geral da PMPR nº 883/2022 regulamenta no âmbito da Corporação o procedimento denominado:',
    options: [
      'Inquérito Técnico (IT).',
      'Sindicância.',
      'Autorização de Grandes Eventos.',
      'Cadeia de Custódia.'
    ],
    answer: 0,
    explanation: 'Correta: A. Portaria do CG nº 883/2022 = Inquérito Técnico.'
  },
  {
    id: 143,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Sobre a competência residual e subsidiária da Polícia Militar no exercício do poder de polícia, conforme o módulo de Poderes Administrativos:',
    options: [
      'A competência residual ocorre na falha dos órgãos, e a subsidiária quando ninguém faz.',
      'A competência residual ocorre quando ninguém faz, e a subsidiária na falha dos órgãos de segurança pública.',
      'A PMPR não possui competência residual nem subsidiária.',
      'Ambas dependem de autorização judicial prévia.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Poderes Administrativos (Introdução ao Poder de Polícia).'
  },
  {
    id: 144,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Qual das condutas abaixo configura simultaneamente tríplice responsabilização (penal, civil e administrativa) do policial militar, conforme exemplificado na UD XIII?',
    options: [
      'Apropriação indevida de bens apreendidos ou prisão ilegal configuradora de abuso de autoridade.',
      'Cumprimento estrito de mandado judicial durante o dia.',
      'Lavratura regular de Boletim de Ocorrência.',
      'Uso proporcional de instrumento de menor potencial ofensivo.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Responsabilidade Funcional (UD XIII - Tríplice Responsabilização).'
  },
  {
    id: 145,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Conforme o módulo da Nova LOB da PMPR (Lei Estadual nº 22.354/2025), o efetivo existente apontado no diagnóstico institucional era de 15.299 policiais militares, representando um déficit aproximado de:',
    options: [
      '10%.',
      '20%.',
      '35%.',
      '50%.'
    ],
    answer: 2,
    explanation: 'Correta: C. Módulo Estrutura Organizacional da PMPR (Fixação de Efetivo: 23.675 fixado / 15.299 existente = déficit de 35%).'
  },
  {
    id: 146,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Na Unidade Didática XII, o caso prático em que um Cabo é preterido na ordem de promoção por equívoco do Secretário da CPP enseja:',
    options: [
      'Nulidade da promoção do "passado à frente" e refazimento do ato para correção da promoção do Cabo preterido.',
      'Manutenção definitiva do ato ilegal por falta de previsão na Súmula 473.',
      'Revogação por conveniência com efeitos ex nunc.',
      'Convalidação automática do ato preteridor.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Poderes Administrativos (Hipóteses Práticas de Nulidade na Polícia Militar - Exemplo 1).'
  },
  {
    id: 147,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Os militares estaduais possuem seis direitos constitucionais exclusivos afetos ao trabalho e cinco relacionados aos servidores públicos em geral, previstos na combinação do:',
    options: [
      'Art. 42, § 1º c/c art. 142, § 3º, X com o art. 7º (VIII, XII, XVII, XVIII, XIX e XXV) e art. 37 (XI, XIII, XIV, XV e XVI, "c") da CF.',
      'Art. 5º, I a V da CF apenas.',
      'Art. 144, § 8º da CF.',
      'Art. 212 do CPC.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Responsabilidade Funcional (UD XIII - Direitos Constitucionais).'
  },
  {
    id: 148,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Qual portaria aprovou o Planejamento Estratégico da PMPR mencionado no material da disciplina?',
    options: [
      'Portaria CG nº 682/2025.',
      'Portaria CG nº 338/2006.',
      'Portaria CG nº 349/2024.',
      'Portaria CG nº 883/2022.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Administrativo (UD XII - Alinhamento Estratégico: Portaria nº 682/2025).'
  },
  {
    id: 149,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'Segundo a LINDB (arts. 20 a 30), mencionada no material de Poderes Administrativos, a Administração ao reavaliar e invalidar seus atos deve considerar:',
    options: [
      'A modulação dos efeitos e a proteção dos direitos legítimos dos administrados.',
      'Apenas a punição imediata sem análise das consequências práticas.',
      'A dispensa de motivação decisória.',
      'A impossibilidade de revisão de qualquer ato administrativo.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Poderes Administrativos (Controles da Administração - LINDB arts. 20 a 30).'
  },
  {
    id: 150,
    type: 'mc',
    theme: 'Direito Administrativo',
    statement: 'São obrigações específicas dos militares estaduais destacadas na comparação de deveres da UD XIII:',
    options: [
      'Hierarquia e disciplina, fardamento, convocação/mobilização pelo Exército Brasileiro, ostensividade, acatamento às ordens e dedicação exclusiva.',
      'Direito à greve, sindicalização e filiação partidária na ativa.',
      'Jornada fixa de 30 horas semanais com direito a hora extra celetista.',
      'Livre escolha de fardamento e dispensa de subordinação.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Responsabilidade Funcional (UD XIII - Comparação de Deveres e Proibições).'
  },

  // --- MÓDULO DIREITO CONSTITUCIONAL APLICADO [IDs 151 a 175] ---
  {
    id: 151,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Na pirâmide hierárquica das normas apresentada no módulo de Direito Constitucional Aplicado, os Tratados Internacionais de Direitos Humanos não aprovados pelo rito de emenda constitucional possuem status:',
    options: [
      'Constitucional.',
      'Supralegal (acima das leis ordinárias e abaixo da Constituição).',
      'De decreto regulamentar.',
      'Inferior às portarias administrativas.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Princípios de Hermenêutica Constitucional (Hierarquia das normas).'
  },
  {
    id: 152,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Qual princípio constitucional impõe que a Constituição seja interpretada como um todo harmônico, solucionando eventuais antinomias aparentes à luz do caso concreto?',
    options: [
      'Princípio da Unidade da Constituição.',
      'Princípio da Simetria Federativa.',
      'Princípio da Reserva do Possível.',
      'Princípio da Anterioridade Tributária.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Princípios de Hermenêutica Constitucional (Princípio da Unidade da Constituição).'
  },
  {
    id: 153,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'O princípio que determina que, ao interpretar uma norma constitucional (especialmente direitos fundamentais), deve-se atribuir a ela a maior eficácia social possível é o:',
    options: [
      'Princípio da Máxima Efetividade.',
      'Princípio da Legalidade Estrita.',
      'Princípio da Subsidiariedade.',
      'Princípio da Insignificância.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Princípios de Hermenêutica Constitucional (Princípio da Máxima Efetividade).'
  },
  {
    id: 154,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Pelo princípio da simetria constitucional (art. 61, § 1º, II, "f" da CF e art. 66, II e III da CE/PR), a iniciativa de leis que alterem o regime jurídico dos militares estaduais compete privativamente ao:',
    options: [
      'Governador do Estado.',
      'Presidente da Assembleia Legislativa.',
      'Comandante-Geral da Polícia Militar.',
      'Procurador-Geral de Justiça.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Princípios de Hermenêutica Constitucional (Princípio da Simetria Constitucional).'
  },
  {
    id: 155,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'A Emenda Constitucional nº 103/2019 alterou o art. 22, inciso XXI da Constituição Federal para incluir na competência privativa da União a legislação sobre normas gerais de:',
    options: [
      'Inatividades e pensões das polícias militares e dos corpos de bombeiros militares.',
      'Trânsito municipal e estacionamento rotativo.',
      'Criação de guardas municipais.',
      'Organização das juntas comerciais.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Federalismo e Competência Legislativa (Art. 22, XXI alterado pela EC nº 103/2019).'
  },
  {
    id: 156,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Sobre o direito à vida e a pena de morte na Constituição Federal (art. 5º, caput e inciso XLVII), é CORRETO afirmar que:',
    options: [
      'A pena de morte é admitida para crimes hediondos em tempo de paz.',
      'Não haverá pena de morte, salvo em caso de guerra declarada.',
      'A pena de morte é absolutamente proibida mesmo em guerra declarada.',
      'Compete ao Governador decretar a pena de morte em estado de sítio.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 5º, XLVII, "a" da CF.'
  },
  {
    id: 157,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Na interpretação do Tema 1200 do STF (RE nº 1.320.744) c/c arts. 125, § 4º e 142, § 3º, VI e VII da CF, a perda do posto e da patente de Oficial da Polícia Militar ocorre mediante:',
    options: [
      'Decisão do Tribunal competente em rito próprio.',
      'Ato administrativo simples do Comandante do Batalhão.',
      'Decisão automática de qualquer juiz de primeiro grau sem processo específico.',
      'Deliberação do Conselho de Sentença do Júri.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direitos Fundamentais (Vedação à Tortura - Interpretação Tema 1200).'
  },
  {
    id: 158,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'A Convenção Americana sobre Direitos Humanos (Pacto de São José da Costa Rica) foi internalizada no Brasil por meio do:',
    options: [
      'Decreto nº 678/1992.',
      'Decreto nº 40/1991.',
      'Decreto nº 10.086/2022.',
      'Decreto nº 8.301/2024.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direitos Fundamentais: CADH = Decreto nº 678/92 (Convenção contra a Tortura = Decreto nº 40/91).'
  },
  {
    id: 159,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Sobre o crime militar previsto no art. 166 do Código Penal Militar (publicação ou crítica indevida por militar), o entendimento atual é de que:',
    options: [
      'Foi revogado e não recepcionado pela CF/88, assim como o art. 21 do CPM.',
      'É constitucional e recepcionado pela CF/88, aplicando-se inclusive a críticas públicas depreciativas em redes sociais ou grupos de WhatsApp contra atos de superiores ou disciplina militar.',
      'Aplica-se apenas a civis.',
      'Foi declarado inconstitucional pelo STF.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direitos Fundamentais (Art. 166 CPM e precedentes).'
  },
  {
    id: 160,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Na distinção conceitual dos direitos da personalidade protegidos pelo art. 5º, X da CF, a HONRA SUBJETIVA e a HONRA OBJETIVA correspondem, respectivamente, a:',
    options: [
      'O conceito conquistado na sociedade e o sentimento de respeitabilidade próprio.',
      'O sentimento de respeitabilidade próprio e o conceito que o indivíduo conquista na sociedade.',
      'A imagem retrato e os hábitos domésticos.',
      'As relações de trabalho e o sigilo bancário.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direitos Fundamentais (Art. 5º, X).'
  },
  {
    id: 161,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'De acordo com o STF no RE 1.042.075/2025 (Repercussão Geral), o acesso aos dados e lista de contatos de aparelho celular apreendido com preso em flagrante:',
    options: [
      'Independe de ordem judicial por se tratar de dado cadastral.',
      'Depende de ordem judicial ou consentimento do possuidor (superando o entendimento anterior sobre lista telefônica).',
      'É sempre permitido se houver denúncia anônima.',
      'Pode ser feito sem autorização apenas por policiais militares.'
    ],
    answer: 1,
    explanation: 'Correta: B. STF RE 1.042.075/2025.'
  },
  {
    id: 162,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Nos termos do art. 150, § 4º do Código Penal e do art. 5º, XI da CF, NÃO se compreende na proteção constitucional de "casa":',
    options: [
      'Quarto de hotel ou motel ocupado.',
      'Barraco precário delimitado do espaço público.',
      'Compartimento aberto ao público onde se exerce atividade comercial.',
      'Escritório profissional não aberto ao público.'
    ],
    answer: 2,
    explanation: 'Correta: C. Art. 150, § 4º, III do CP protege apenas compartimento NÃO aberto ao público.'
  },
  {
    id: 163,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Quanto ao sigilo de dados telemáticos (registros de acesso e conexão na internet), a legislação específica referenciada no módulo de Direito Constitucional é a:',
    options: [
      'Lei nº 12.965/2014 (art. 22).',
      'Lei Complementar nº 105/2001.',
      'Lei nº 7.210/1984.',
      'Lei nº 10.671/2003.'
    ],
    answer: 0,
    explanation: 'Correta: A. Dados telemáticos = art. 22 da Lei nº 12.965/14 (Dados bancários = LC 105/2001; Dados fiscais = art. 198, § 1º, I CTN).'
  },
  {
    id: 164,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Na classificação das formas de captação de comunicações (Lei nº 9.296/1996), quando um terceiro capta a comunicação telefônica sem o conhecimento de nenhum dos interlocutores, ocorre:',
    options: [
      'Interceptação telefônica.',
      'Escuta telefônica.',
      'Gravação telefônica.',
      'Acesso a dados cadastrais.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direitos Fundamentais (Comunicação Telefônica e Telemática).'
  },
  {
    id: 165,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Sobre o direito ao silêncio ("Aviso de Miranda" - art. 5º, LXIII, CF), qual é a divergência jurisprudencial apontada no material entre o STF e o STJ?',
    options: [
      'O STF entende que há obrigação de informar o direito ao silêncio desde a prisão efetuada por policial militar; o STJ entende que a falta da advertência não gera nulidade absoluta, exigindo demonstração de prejuízo concreto.',
      'Ambos os Tribunais entendem que o direito ao silêncio não se aplica à Polícia Militar.',
      'O STJ exige nulidade absoluta automática e o STF exige prejuízo.',
      'Nenhum dos dois Tribunais reconhece o princípio nemo tenetur se detegere.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direitos Fundamentais (Aviso de Miranda - STJ e STF).'
  },
  {
    id: 166,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'De acordo com o Estatuto da Advocacia (art. 7º, IV, § 3º da Lei nº 8.906/94), o advogado preso em flagrante por motivo ligado ao exercício da profissão:',
    options: [
      'Não pode ser preso em nenhuma hipótese.',
      'Somente pode ser autuado em flagrante em caso de crime inafiançável, assegurada a presença de representante da OAB.',
      'Pode ser preso por qualquer contravenção penal sem comunicação à OAB.',
      'Fica sujeito a incomunicabilidade por 5 dias.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direitos Fundamentais (Advogado - Art. 7º, IV, § 3º).'
  },
  {
    id: 167,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'A Resolução CNMP nº 279/2023 regulamenta o controle externo da atividade policial exercido pelo Ministério Público (art. 129, VII, CF), classificando o controle em:',
    options: [
      'Difuso (exercido por qualquer membro do MP) e concentrado (exercido por órgãos especiais para isso).',
      'Apenas administrativo interno.',
      'Exclusivamente preventivo sem visitas a unidades.',
      'Restrito aos crimes dolosos contra a vida.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 4º da Resolução CNMP nº 279/2023.'
  },
  {
    id: 168,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Pelo princípio republicano (art. 1º, parágrafo único, CF e ADPF 444), é CORRETO afirmar que:',
    options: [
      'O poder é vitalício e transmitido por hereditariedade.',
      'A forma de atingir o poder é pelo voto, há temporariedade no poder e todos os cidadãos devem ser tratados perante o direito com a mesma deferência e rigor.',
      'O Estado é irresponsável pelos atos lesivos de seus agentes.',
      'Existem privilégios de classe perante a lei penal.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Princípios Materiais Estruturantes (Princípio Republicano).'
  },
  {
    id: 169,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Sobre o direito de filiação partidária e elegibilidade dos militares (art. 14, § 8º e art. 142, § 3º, V, CF), assinale a alternativa CORRETA:',
    options: [
      'O militar em serviço ativo pode filiar-se a partido político durante o ano eleitoral.',
      'Enquanto em serviço ativo, o militar não pode estar filiado a partidos políticos; se contar com menos de 10 anos de serviço e candidatar-se, deverá afastar-se da atividade.',
      'O militar com mais de 10 anos de serviço é exonerado definitivamente no registro da candidatura.',
      'Militares são inelegíveis em qualquer hipótese.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 142, § 3º, V e art. 14, § 8º, I e II da CF.'
  },
  {
    id: 170,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'No tema da busca pessoal e fundada suspeita (art. 244 CPP), qual situação foi considerada pelo STF (RHC 229.514 AgR-PE, 2023) como elemento objetivo que justifica a busca pessoal em via pública?',
    options: [
      'Apenas a cor da roupa do transeunte.',
      'Fugir ao avistar viatura, pulando muros, gesticulando como quem segura algo na cintura.',
      'Caminhar calmamente em horário comercial sem nenhum indício.',
      'Intuição pessoal exclusiva do abordador sem descrição fática.'
    ],
    answer: 1,
    explanation: 'Correta: B. STF, RHC 229.514 AgR-PE.'
  },
  {
    id: 171,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'No tema do ingresso domiciliar (art. 5º, XI, CF), a Teoria do Juízo Aparente relaciona-se com:',
    options: [
      'A validade de provas colhidas mediante autorização judicial expedida por juízo aparentemente competente à época da decisão.',
      'A dispensa de mandado judicial durante a noite.',
      'A entrada forçada baseada apenas em denúncia anônima.',
      'A revogação do art. 150 do Código Penal.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direitos Fundamentais (Inviolabilidade Domiciliar - Teoria do Juízo Aparente).'
  },
  {
    id: 172,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Compete à Polícia Penal Federal e Estadual (art. 144, § 5º-A da CF), conforme o módulo de Federalismo e Competência:',
    options: [
      'O patrulhamento ostensivo das rodovias federais.',
      'A segurança dos estabelecimentos penais (interna e externa), transporte de presos para audiências e gerenciamento de crises e rebeliões.',
      'A polícia marítima, aeroportuária e de fronteiras.',
      'A apuração exclusiva de crimes militares.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Federalismo e Competência Legislativa (Polícia Penal Federal - art. 144, § 5º-A).'
  },
  {
    id: 173,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Sobre as Guardas Municipais (art. 144, § 8º, CF), o STF firmou no RE 608.588 (Tema de Repercussão Geral 656, 2025) que elas:',
    options: [
      'Não integram o Sistema Único de Segurança Pública.',
      'Promovem segurança urbana por meio do policiamento preventivo e comunitário, respeitadas as atribuições dos demais órgãos.',
      'Substituem integralmente a Polícia Civil na investigação de homicídios.',
      'São forças auxiliares e reserva do Exército Brasileiro.'
    ],
    answer: 1,
    explanation: 'Correta: B. STF, RE 608.588 (Tema 656) e ADPF 995.'
  },
  {
    id: 174,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'Na repartição constitucional de competências legislativas, quando a União não edita normas gerais sobre matéria de competência concorrente (art. 24, § 3º, CF), os Estados exercerão:',
    options: [
      'Competência legislativa plena (supletiva), para atender a suas peculiaridades.',
      'Nenhuma competência, ficando proibidos de legislar.',
      'Competência privativa delegada pelo STF.',
      'Competência exclusiva municipal.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 24, § 3º da CF (competência supletiva plena).'
  },
  {
    id: 175,
    type: 'mc',
    theme: 'Direito Constitucional',
    statement: 'O artigo 16 da Declaração dos Direitos do Homem e do Cidadão de 1789, citado na introdução ao Constitucionalismo Moderno, estabelece que não tem Constituição a sociedade em que:',
    options: [
      'Não esteja assegurada a garantia dos direitos nem determinada a separação dos Poderes.',
      'Não exista monarquia absolutista.',
      'O poder esteja concentrado nas mãos do Imperador.',
      'Não haja voto censitário.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Constitucionalismo Moderno (Art. 16 DUDHC).'
  },

  // --- MÓDULO DIREITO PENAL E PROCESSO PENAL [IDs 176 a 200] ---
  {
    id: 176,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Sobre os pontos operacionais da identificação do tipo penal na ocorrência policial (módulo de Direito Penal e Processual Penal), o policial deve observar:',
    options: [
      'Elementares objetivas, consumação x tentativa, concurso de crimes, erro na capitulação e ação penal.',
      'Apenas a dosimetria final da pena privativa de liberdade.',
      'Exclusivamente a prescrição retroativa.',
      'Somente o regime inicial de cumprimento de pena.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Penal e Processual Penal (1.1 Identificação do tipo penal na ocorrência).'
  },
  {
    id: 177,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'No tema da responsabilidade penal do policial (módulo de Direito Penal), quando o policial militar tem o dever legal de agir para evitar um resultado lesivo e permanece inerte podendo agir, responde por:',
    options: [
      'Omissão imprópria (art. 13, § 2º do Código Penal).',
      'Crime impossível (art. 17 do Código Penal).',
      'Arrependimento posterior (art. 16 do Código Penal).',
      'Erro de proibição inevitável.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 13, § 2º do CP (responsabilidade do garantidor).'
  },
  {
    id: 178,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Qual é a diferença jurídica fundamental entre FLAGRANTE ESPERADO e FLAGRANTE PREPARADO (Súmula 145 do STF)?',
    options: [
      'Ambos são inválidos e geram relaxamento imediato.',
      'No flagrante esperado a polícia apenas monitora e aguarda a prática delitiva sem induzir o agente (válido); no flagrante preparado há provocação policial que induz o agente e torna impossível a consumação (inválido - Súmula 145 STF).',
      'No flagrante preparado o crime se consuma normalmente.',
      'O flagrante esperado exige mandado de prisão preventiva.'
    ],
    answer: 1,
    explanation: 'Correta: B. Módulo Direito Penal e Processual Penal (2.2 Modalidades de flagrante).'
  },
  {
    id: 179,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'A Súmula Vinculante nº 11 do STF exige que o uso excepcional de algemas seja:',
    options: [
      'Justificado por escrito, sob pena de responsabilidade disciplinar, civil e penal do agente ou da autoridade e de nulidade da prisão ou do ato processual a que se refere.',
      'Aplicado indistintamente a todo conduzido em viatura.',
      'Dispensado de qualquer registro no Boletim de Ocorrência.',
      'Autorizado previamente pelo Ministério Público.'
    ],
    answer: 0,
    explanation: 'Correta: A. Súmula Vinculante 11 do STF.'
  },
  {
    id: 180,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Na cadeia de custódia (art. 158-B do CPP), a etapa imediatamente posterior ao RECONHECIMENTO e anterior à FIXAÇÃO é o(a):',
    options: [
      'Isolamento.',
      'Descarte.',
      'Processamento.',
      'Transporte.'
    ],
    answer: 0,
    explanation: 'Correta: A. Sequência do art. 158-B CPP: 1. Reconhecimento -> 2. Isolamento -> 3. Fixação -> 4. Coleta...'
  },
  {
    id: 181,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Na cadeia de custódia (art. 158-B do CPP), as três últimas etapas do ciclo legal são:',
    options: [
      'Processamento, armazenamento e descarte.',
      'Coleta, acondicionamento e transporte.',
      'Reconhecimento, isolamento e fixação.',
      'Recebimento, coleta e isolamento.'
    ],
    answer: 0,
    explanation: 'Correta: A. Etapas 8, 9 e 10 do art. 158-B CPP: Processamento, Armazenamento e Descarte.'
  },
  {
    id: 182,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'A Diretriz nº 008/2024 – PMPR regula no âmbito da Polícia Militar do Paraná:',
    options: [
      'Os procedimentos da cadeia de custódia e a atuação do primeiro interventor.',
      'O pagamento de Requisições de Pequeno Valor (RPV).',
      'A concessão de férias e licenças especiais.',
      'A licitação de viaturas policiais.'
    ],
    answer: 0,
    explanation: 'Correta: A. Diretriz nº 008/2024 – PMPR.'
  },
  {
    id: 183,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Sobre a prisão por descumprimento de medida protetiva de urgência (art. 24-A da Lei nº 11.340/2006), os três cuidados operacionais destacados no módulo de Direito Penal são:',
    options: [
      'Proporcionalidade, registro detalhado e proteção da vítima.',
      'Sigilo absoluto perante o juiz, liberação do agressor e ausência de BO.',
      'Fiança arbitrada pela guarnição, advertência verbal e retenção de documentos.',
      'Condução sem comunicação ao juízo, uso irrestrito de algemas e exposição pública.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Penal e Processual Penal (5.2 Atuação da PM - Cuidados).'
  },
  {
    id: 184,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Qual norma legal inseriu expressamente a audiência de custódia no art. 310 do Código de Processo Penal, consolidando o previsto na Resolução CNJ nº 213/2015?',
    options: [
      'Lei nº 13.964/2019.',
      'Lei nº 14.133/2021.',
      'Lei nº 13.709/2018.',
      'Lei nº 13.060/2014.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direitos Fundamentais (Audiências de Custódia - CPP art. 310 legalizado pela Lei nº 13.964/2019).'
  },
  {
    id: 185,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'De acordo com a Lei nº 9.455/1997 (Lei de Tortura), qual das finalidades abaixo tipifica o crime de tortura mediante constrangimento com emprego de violência ou grave ameaça?',
    options: [
      'Obter informação, declaração ou confissão da vítima ou de terceira pessoa, provocar ação ou omissão de natureza criminosa, ou em razão de discriminação racial ou religiosa.',
      'Imobilizar agressor armado em legítima defesa proporcional.',
      'Conduzir preso em flagrante à delegacia sem violência.',
      'Cumprir mandado de busca judicial durante o dia.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 1º, I da Lei nº 9.455/1997.'
  },
  {
    id: 186,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Na Lei de Abuso de Autoridade (Lei nº 13.869/2019), o elemento subjetivo especial exigido para a configuração dos crimes é:',
    options: [
      'Culpa consciente ou inconsciente.',
      'Finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou agir por mero capricho ou satisfação pessoal.',
      'Dolo eventual presumido.',
      'Responsabilidade objetiva.'
    ],
    answer: 1,
    explanation: 'Correta: B. Art. 1º, § 1º da Lei nº 13.869/2019.'
  },
  {
    id: 187,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Constitui conduta tipificada na Lei de Abuso de Autoridade (Lei nº 13.869/2019) destacada no módulo de Direito Penal:',
    options: [
      'Expor preso a situação vexatória ou constrangimento ilegal, decretar/executar prisão manifestamente ilegal ou invadir domicílio sem amparo legal.',
      'Divergir razoavelmente na interpretação da lei penal.',
      'Realizar busca pessoal diante de elementos objetivos verificáveis.',
      'Prestar socorro no interior de residência em caso de incêndio.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Penal e Processual Penal (6.3 Lei Federal nº 13.869/2019).'
  },
  {
    id: 188,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'No controle judicial da prisão em flagrante, quando o juiz verifica que a prisão em flagrante é ILEGAL, a medida constitucional cabível (art. 5º, LXV, CF) é o(a):',
    options: [
      'Relaxamento da prisão.',
      'Concessão de liberdade provisória com fiança.',
      'Conversão em prisão preventiva.',
      'Decretação de prisão temporária.'
    ],
    answer: 0,
    explanation: 'Correta: A. Prisão ilegal = relaxamento (art. 5º, LXV, CF).'
  },
  {
    id: 189,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Quando o agente é perseguido, logo após o crime, pela autoridade, pelo ofendido ou por qualquer pessoa, em situação que faça presumir ser autor da infração, configura-se o:',
    options: [
      'Flagrante impróprio.',
      'Flagrante próprio.',
      'Flagrante presumido.',
      'Flagrante preparado.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 302, III do CPP (flagrante impróprio).'
  },
  {
    id: 190,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Sobre o cumprimento de mandado de busca e apreensão domiciliar, o art. 5º, XI da CF e a Lei nº 13.869/2019 determinam que:',
    options: [
      'Deve ser cumprido durante o dia (entre 05h e 21h), respeitando a delimitação objetiva do mandado e a dignidade da pessoa humana.',
      'Pode ser cumprido a qualquer hora da madrugada sem exceção.',
      'Autoriza a apreensão de objetos sem relação com o fato investigado e sem registro.',
      'Dispensa a leitura e conferência formal do mandado.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 5º, XI CF, art. 245 CPP e art. 22, § 1º, III da Lei nº 13.869/2019.'
  },
  {
    id: 191,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Na investigação de crimes militares, o Código de Processo Penal Militar (art. 176 do CPPM) prevê que a busca domiciliar poderá ser ordenada pelo juiz, de ofício ou a requerimento das partes, ou determinada pela:',
    options: [
      'Autoridade policial militar.',
      'Guarda Municipal.',
      'Defensoria Pública.',
      'Secretaria da Fazenda.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 176 do CPPM citado no módulo de Direitos Fundamentais (Inviolabilidade Domiciliar).'
  },
  {
    id: 192,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Em caso de crime doloso contra a vida praticado por militar estadual contra civil, a apuração na PMPR segue a normatização interna indicada no módulo de Direito Constitucional, que é a:',
    options: [
      'IN 001/2026 (com julgamento pelo Tribunal do Júri, art. 125, § 4º, CF).',
      'Portaria CG nº 349/2024.',
      'Resolução SEFA nº 4/2026.',
      'Portaria CG nº 682/2025.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Federalismo e Competência (Polícia Militar - Doloso contra a vida: IN 001/2026).'
  },
  {
    id: 193,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Qual é o conceito legal de cadeia de custódia estabelecido no art. 158-A do Código de Processo Penal?',
    options: [
      'Conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes, para rastrear sua posse e manuseio a partir de seu reconhecimento até o descarte.',
      'Apenas o transporte do preso até a audiência de custódia.',
      'O arquivamento definitivo do inquérito policial.',
      'A intimação das testemunhas de defesa em juízo.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 158-A do CPP.'
  },
  {
    id: 194,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Sobre o delito de abuso de autoridade previsto no art. 20 da Lei nº 13.869/2019 (citado junto ao art. 7º, III do Estatuto da OAB no módulo de Direitos Fundamentais), constitui crime:',
    options: [
      'Impedir, sem justa causa, a entrevista pessoal e reservada do preso com seu advogado.',
      'Exigir procuração para vista de autos públicos.',
      'Comunicar a prisão à família do detido.',
      'Apresentar o preso ao juiz em 24 horas.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 20 da Lei nº 13.869/2019 e art. 7º, III da Lei nº 8.906/94.'
  },
  {
    id: 195,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Em relação ao art. 33 da Lei nº 13.869/2019, mencionado no módulo sobre o Princípio do Estado Democrático de Direito, o dispositivo criminaliza:',
    options: [
      'Exigir informação ou cumprimento de obrigação, inclusive o dever de fazer ou de não fazer, sem expresso amparo legal.',
      'Lavrar auto de prisão em flagrante delito.',
      'Realizar policiamento ostensivo preventivo.',
      'Solicitar identificação em abordagem fundada.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 33 da Lei nº 13.869/2019 (Princípio da Legalidade - art. 5º, II, CF).'
  },
  {
    id: 196,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Nos termos do art. 22, § 2º da Lei nº 13.869/2019, NÃO haverá crime de abuso de autoridade no ingresso em imóvel alheio sem mandado quando houver:',
    options: [
      'Fundados indícios de que na casa ocorre flagrante delito ou desastre, ou para prestar socorro, ainda que posteriormente não se encontre objeto ilícito.',
      'Mera curiosidade do agente público.',
      'Vingança pessoal contra o morador.',
      'Cumprimento de mandado civil às 3h da madrugada.'
    ],
    answer: 0,
    explanation: 'Correta: A. Art. 22, § 2º da Lei nº 13.869/2019 e art. 5º, XI da CF.'
  },
  {
    id: 197,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Na análise do STJ de 2026 sobre abordagem em local conhecido por tráfico onde o abordado porta pequena quantidade de maconha e confessa possuir mais drogas em casa (módulo de Direitos Fundamentais - "Analise"):',
    options: [
      'O STJ tem exigido fundadas razões objetivas prévias e consentimento livre e comprovado para validar o ingresso domiciliar, afastando entradas baseadas apenas em nervosismo ou pequena posse fora da residência sem conexão comprovada.',
      'A posse de qualquer quantidade na rua autoriza automaticamente o arrombamento de todas as casas da rua.',
      'A confissão informal dispensa qualquer termo de autorização ou filmagem.',
      'O nervosismo isolado é considerado prova plena de tráfico domiciliar.'
    ],
    answer: 0,
    explanation: 'Correta: A. Jurisprudência do STJ (2026) analisada no módulo de Direitos Fundamentais.'
  },
  {
    id: 198,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'Quanto ao crime de concussão (art. 316 CP) e corrupção passiva (art. 317 CP), citados no tópico 1.1 (Identificação do tipo penal na ocorrência), a diferença central entre os núcleos dos tipos é:',
    options: [
      'Na concussão o funcionário público EXIGE vantagem indevida; na corrupção passiva ele SOLICITA, RECEBE ou ACEITA PROMESSA de vantagem indevida.',
      'Ambos exigem violência física contra o particular.',
      'A concussão é praticada apenas por particular contra o Estado.',
      'Não há diferença entre os dois tipos penais.'
    ],
    answer: 0,
    explanation: 'Correta: A. Arts. 316 e 317 do Código Penal.'
  },
  {
    id: 199,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'A vedação constitucional à utilização de provas obtidas por meios ilícitos no processo está expressamente prevista no:',
    options: [
      'Art. 5º, inciso LVI da Constituição Federal.',
      'Art. 144, § 8º da Constituição Federal.',
      'Art. 212 do Código de Processo Civil.',
      'Art. 104 do Código Civil.'
    ],
    answer: 0,
    explanation: 'Correta: A. Módulo Direito Penal e Processual Penal (1.2 Standard probatório mínimo - Vedação à prova ilícita: art. 5º, LVI, CF).'
  },
  {
    id: 200,
    type: 'mc',
    theme: 'Penal e Processo Penal',
    statement: 'De acordo com o tópico final do módulo de Direito Penal e Processual Penal ("Atuação Policial Segura"), a atuação constitucionalmente adequada exige:',
    options: [
      'Identificação correta das elementares do tipo, standard probatório mínimo para abordagem, fundamentação objetiva da entrada domiciliar, observância da cadeia de custódia (Diretriz 008/2024 – PMPR), respeito às garantias fundamentais e atuação proporcional e motivada.',
      'Dispensa de registro formal quando não houver apreensão de armas.',
      'Acesso imediato ao celular do preso sem ordem judicial.',
      'Uso irrestrito da força antes da verbalização.'
    ],
    answer: 0,
    explanation: 'Correta: A. Slide final do Módulo Direito Penal e Processual Penal (Atuação Policial Segura).'
  }
];

export const THEMES = [
  'Todos',
  'Penal e Processo Penal',
  'Direito Constitucional',
  'Direito Administrativo',
  'Direito Civil'
];
