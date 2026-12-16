// ============================================================
// Biblioteca CPFL — dados dos manuais e das perguntas frequentes
// (SENAI · Guilherme Ortiz · turma 2026)
//
// COMO ADICIONAR UM MANUAL:
//   Copie um bloco inteiro de MANUAIS_BASE (de "{" até "},"),
//   cole antes do "]" final e troque:
//     id        -> número do arquivo no HighTech School (cad_id_arquivo);
//                  a URL do PDF (campo "url" de Manual) é montada
//                  automaticamente a partir dele: BASE + id.
//     titulo    -> nome do manual
//     icone     -> um emoji
//     cor       -> cor de destaque em hexadecimal, ex.: "#1a7f4b"
//     resumo    -> 2 a 3 frases sobre o conteúdo
//     capitulos -> lista de pares [seção, descrição curta],
//                  ex.: ["7.1", "Chave faca unipolar"]
//   Não precisa mexer em mais nada: a página monta o card sozinha.
//
// COMO ADICIONAR UMA PERGUNTA:
//   Copie um bloco de PERGUNTAS e troque:
//     titulo -> a pergunta legível, mostrada nas sugestões
//     q      -> palavras-chave SEM acento (é o que a busca compara)
//     a      -> a resposta, citando a seção do manual
//     s      -> fonte no formato "88862 · 7.1.1" (id do manual · seção)
// ============================================================

export interface Manual {
  /** Número do arquivo no HighTech School (cad_id_arquivo). */
  id: number;
  icone: string;
  /** Cor de destaque em hexadecimal, ex.: "#1a7f4b". */
  cor: string;
  titulo: string;
  resumo: string;
  /** Pares [seção, descrição curta]. */
  capitulos: [string, string][];
  /** URL do PDF, montada automaticamente como BASE + id. */
  url: string;
}

export interface Pergunta {
  /** Pergunta legível, mostrada nas sugestões. */
  titulo: string;
  /** Palavras-chave SEM acento (é o que a busca compara). */
  q: string;
  /** Resposta, citando a seção do manual. */
  a: string;
  /** Fonte no formato "88862 · 7.1.1" (id do manual · seção). */
  s: string;
}

/** Prefixo da URL dos PDFs no HighTech School; a URL final é BASE + id. */
export const BASE =
  "https://hightechschool.clae.com.br/pt_exibir_arquivos_azure.php?cad_acao=ACAO_VISUALIZAR_ANEXO_ATIVIDADE&cad_id_arquivo=";

const MANUAIS_BASE: Omit<Manual, "url">[] = [
  {
    id: 88802,
    icone: "🧾",
    cor: "#b7791f",
    titulo: "Tarefas Técnicas Comerciais",
    resumo:
      "Procedimentos das tarefas comerciais na medição do cliente: inspeção de padrão de entrada, ligação, corte e religação do fornecimento. Abrange também retirada e substituição de ramal, medidor e disjuntor, além da triagem dos serviços.",
    capitulos: [
      ["6", "Regras básicas e critérios de intervenção na medição (luvas/protetor facial)"],
      ["7.1", "Inspeção de padrão de entrada"],
      ["7.2", "Ligação de instalação consumidora"],
      ["7.3", "Corte de fornecimento"],
      ["7.4", "Religação"],
      ["7.5", "Retirada de ramal"],
      ["7.5", "Retirada de medidor"],
      ["7.6", "Substituição de ramal"],
      ["7.6", "Substituição de medidor/disjuntor"],
      ["7.10", "Triagem"],
    ],
  },
  {
    id: 88800,
    icone: "📟",
    cor: "#0e7c86",
    titulo: "Conjunto de Medição Externa",
    resumo:
      "Teste do conjunto de medição externa e instalação/retirada de baipasse em conjunto avariado, nas tensões de 15/25 kV. Traz os critérios de observação do teste a vazio e os cuidados no corte dos condutores junto às buchas.",
    capitulos: [
      ["1.1", "Teste da medição externa a vazio"],
      ["1.1", "Elos de 1H nas chaves fusíveis durante o teste"],
      ["1.1", "Observação do comportamento por 5 minutos com elos 1H"],
      ["1.2", "Baipasse em conjunto de medição externa avariado"],
      ["1.2", "Instalação do baipasse"],
      ["1.2", "Retirada do baipasse"],
      ["1.2", "Corte mínimo de 40 cm da bucha"],
      ["—", "Aplicação em redes de 15/25 kV"],
    ],
  },
  {
    id: 88862,
    icone: "⚡",
    cor: "#c0392b",
    titulo: "Manobras de Chaves até 34,5 kV",
    resumo:
      "Abertura e fechamento de chaves em redes de distribuição até 34,5 kV: faca, by-pass, fusível/lâmina, religadora, GLV, Omni Rupter, banco de capacitor e tripolar a óleo. Define os limites de corrente para manobra sem DAC e a ordem de operação das fases conforme as distâncias entre chaves.",
    capitulos: [
      ["6", "Regras básicas: movimento rápido e firme, placa de interdição"],
      ["6.1", "Limites sem DAC: fusível/faca até 6 A (11,9/13,8 kV), 3 A (23,1 kV), 2 A (34,5 kV); 112,5 kVA"],
      ["7.1", "Chave faca unipolar: abrir/fechar e manobra com DAC"],
      ["7.1.1", "Ordem de abertura/fechamento conforme as distâncias entre as chaves (iguais ou diferentes)"],
      ["7.2", "Chave by-pass"],
      ["7.3", "Chave fusível ou lâmina"],
      ["7.4", "Chave fusível religadora e seu bloqueio"],
      ["7.5", "GLV: retirar e colocar"],
      ["7.6", "Omni Rupter"],
      ["7.7", "Banco de capacitor"],
      ["7.8", "Chave tripolar a óleo"],
    ],
  },
  {
    id: 92473,
    icone: "🗼",
    cor: "#1a7f4b",
    titulo: "Rede Primária Condutores Nus 15/25 kV — Estruturas Básicas",
    resumo:
      "Montagem das estruturas básicas da rede primária de condutores nus em 15/25 kV, nas famílias N, M, B, T e U e tipos 1 a 4 (tangente, ângulo, encabeçamento simples e duplo). Inclui cotas de cruzeta e espaçamento entre fases, derivações, beco, circuito duplo, cruzamento aéreo e afastamentos mínimos.",
    capitulos: [
      ["6.2", "Fixação: cruzetas de 2,00 m, 2,40 m e 3,20 m"],
      ["6.5", "Famílias das estruturas básicas: N, M, B, T e U"],
      ["6.5", "Tipos 1 a 4: tangente, ângulo, encabeçamento simples e encabeçamento duplo"],
      ["6.5", "Estrutura N (N3/N4): cruzeta de 2,00 m, fases espaçadas de 850 mm"],
      ["6.5", "Estrutura M (M1–M4)"],
      ["6.5", "Estrutura B (B1–B4), em beco: fases espaçadas de 600 mm"],
      ["6.5", "Estrutura T (T1/T2): fases espaçadas de 900 mm, fase central elevada"],
      ["6.5", "Estrutura TE: cruzeta de aço de 2,80 m"],
      ["6.5", "Estrutura U (U1–U4)"],
      ["6.6", "Derivações"],
      ["6.7", "Beco tangente"],
      ["6.10", "Cruzamento aéreo (flying tap)"],
      ["6.11", "Afastamentos mínimos"],
    ],
  },
  {
    id: 92483,
    icone: "🔧",
    cor: "#5b4bc4",
    titulo: "Construção e Manutenção em Redes Desenergizadas até 34,5 kV",
    resumo:
      "Construção e manutenção, leve e pesada, em redes desenergizadas até 34,5 kV: estruturas, chaves, transformadores, postes e condutores. Inclui tarefas preliminares com APR, desenergização e aterramento, e a substituição de transformador com talha.",
    capitulos: [
      ["—", "Tarefas preliminares, APR e placa de interdição"],
      ["—", "Desenergização e aterramento antes do serviço"],
      ["7", "Manutenção leve: conexões"],
      ["7", "Manutenção leve: estruturas"],
      ["7", "Manutenção leve: chaves"],
      ["7", "Manutenção leve: transformador"],
      ["7.19", "Substituição de transformador com talha"],
      ["8", "Construção leve"],
      ["9", "Manutenção pesada: poste"],
      ["9", "Manutenção pesada: equipamento e transformador"],
      ["10", "Construção pesada"],
    ],
  },
];

/** Manuais com a URL do PDF já montada (BASE + id). */
export const MANUAIS: Manual[] = MANUAIS_BASE.map((m) => ({
  ...m,
  url: BASE + m.id,
}));

export const PERGUNTAS: Pergunta[] = [
  {
    titulo: "Qual a ordem de abertura das chaves com distâncias iguais?",
    q: "ordem abrir abertura chave distancias iguais faca fases",
    a: "Distâncias iguais: abrir primeiro a chave mais distante do poste, depois a do meio e por último a mais perto do poste. (Manobras, seção 7.1.1)",
    s: "88862 · 7.1.1",
  },
  {
    titulo: "Qual a ordem de abertura das chaves com distâncias diferentes?",
    q: "ordem abrir abertura chave distancias diferentes faca fases",
    a: "Distâncias diferentes: abrir primeiro a chave mais próxima da chave do meio, depois a mais distante da do meio e por último a chave do meio. (Manobras, seção 7.1.1)",
    s: "88862 · 7.1.1",
  },
  {
    titulo: "Qual a ordem de fechamento das chaves?",
    q: "ordem fechar fechamento chave distancias iguais diferentes fases",
    a: "O fechamento segue a ordem inversa da abertura: com distâncias iguais, primeiro a mais perto do poste, depois a do meio e por último a mais distante; com distâncias diferentes, primeiro a do meio, depois a mais distante da do meio e por último a mais próxima da do meio. (Manobras, seção 7.1.1)",
    s: "88862 · 7.1.1",
  },
  {
    titulo: "Qual o limite de corrente para abrir chave sem DAC?",
    q: "limite abrir sem dac corrente ampere 6a 3a 2a kva",
    a: "Sem DAC: até 6 A em 11,9/13,8 kV, 3 A em 23,1 kV e 2 A em 34,5 kV (112,5 kVA). Acima disso, abrir com DAC ou solicitar desligamento (pisca). (Manobras, seção 6.1)",
    s: "88862 · 6.1",
  },
  {
    titulo: "Quando preciso usar o DAC na manobra?",
    q: "dac quando usar acima limite desligamento pisca",
    a: "Quando a corrente passa dos limites da seção 6.1 (6 A em 11,9/13,8 kV, 3 A em 23,1 kV, 2 A em 34,5 kV), a abertura da chave faca/fusível deve ser feita com DAC ou com desligamento solicitado (pisca). (Manobras, seções 6.1 e 7.1)",
    s: "88862 · 6.1",
  },
  {
    titulo: "Como manobrar a chave faca unipolar?",
    q: "chave faca unipolar abrir fechar vara manobra",
    a: "A abertura e o fechamento da chave faca unipolar, inclusive com DAC, estão na seção 7.1; o movimento deve ser rápido e firme, respeitando os limites sem DAC da seção 6.1 e a ordem entre fases da seção 7.1.1. (Manobras, seção 7.1)",
    s: "88862 · 7.1",
  },
  {
    titulo: "Como manobrar a chave by-pass?",
    q: "chave by-pass bypass baipasse manobra",
    a: "A manobra da chave by-pass está na seção 7.2 do manual de manobras; valem as regras básicas da seção 6 (movimento rápido e firme, placa de interdição). (Manobras, seção 7.2)",
    s: "88862 · 7.2",
  },
  {
    titulo: "Como manobrar a chave fusível ou lâmina?",
    q: "chave fusivel lamina abrir fechar elo",
    a: "A manobra da chave fusível ou lâmina está na seção 7.3; sem DAC, respeite os limites de corrente da seção 6.1 conforme a tensão da rede. (Manobras, seção 7.3)",
    s: "88862 · 7.3",
  },
  {
    titulo: "Como manobrar e bloquear a chave fusível religadora?",
    q: "chave fusivel religadora bloqueio manobra",
    a: "A manobra da chave fusível religadora e o seu bloqueio estão na seção 7.4 do manual de manobras. (Manobras, seção 7.4)",
    s: "88862 · 7.4",
  },
  {
    titulo: "Como retirar e colocar o GLV?",
    q: "glv retirar colocar manobra",
    a: "A retirada e a colocação do GLV estão na seção 7.5 do manual de manobras. (Manobras, seção 7.5)",
    s: "88862 · 7.5",
  },
  {
    titulo: "Como manobrar a Omni Rupter?",
    q: "omni rupter chave manobra",
    a: "A manobra da chave Omni Rupter está na seção 7.6 do manual de manobras. (Manobras, seção 7.6)",
    s: "88862 · 7.6",
  },
  {
    titulo: "Como manobrar o banco de capacitor?",
    q: "banco capacitor chave manobra ligar desligar",
    a: "A manobra do banco de capacitor está na seção 7.7 do manual de manobras. (Manobras, seção 7.7)",
    s: "88862 · 7.7",
  },
  {
    titulo: "Como manobrar a chave tripolar a óleo?",
    q: "chave tripolar oleo manobra",
    a: "A manobra da chave tripolar a óleo está na seção 7.8 do manual de manobras. (Manobras, seção 7.8)",
    s: "88862 · 7.8",
  },
  {
    titulo: "Quais são as famílias de estruturas básicas?",
    q: "estruturas basicas familias n m b t u tipos",
    a: "As estruturas básicas são das famílias N, M, B, T e U, com tipos 1 a 4 conforme a função na rede (tangente, ângulo, encabeçamento simples e duplo), detalhadas nos desenhos da seção 6.5. (Estruturas Básicas, seção 6.5)",
    s: "92473 · 6.5",
  },
  {
    titulo: "O que significam os tipos 1, 2, 3 e 4 das estruturas?",
    q: "tipos 1 2 3 4 tangente angulo encabecamento simples duplo",
    a: "Tipo 1: tangente; tipo 2: ângulo; tipo 3: encabeçamento simples; tipo 4: encabeçamento duplo — por exemplo B1 tangente, B2 ângulo, B3 encabeçamento simples e B4 encabeçamento duplo. Confira sempre o desenho da família (N/M/B/T/U) na seção 6.5. (Estruturas Básicas, seção 6.5)",
    s: "92473 · 6.5",
  },
  {
    titulo: "Como é a estrutura N e qual o espaçamento das fases?",
    q: "estrutura n n3 n4 cruzeta 850mm fases espacamento",
    a: "A estrutura N (N3/N4) usa cruzeta de 2,00 m com as fases espaçadas de 850 mm. (Estruturas Básicas, seção 6.5)",
    s: "92473 · 6.5",
  },
  {
    titulo: "Como é a estrutura B (beco) e qual o espaçamento das fases?",
    q: "estrutura b beco b1 b2 b3 b4 600mm fases",
    a: "A estrutura B é a de beco (poste na extremidade da cruzeta), com fases espaçadas de 600 mm: B1 tangente, B2 ângulo, B3 encabeçamento simples e B4 encabeçamento duplo. (Estruturas Básicas, seção 6.5)",
    s: "92473 · 6.5",
  },
  {
    titulo: "O que é a estrutura B3?",
    q: "estrutura b3 beco encabecamento simples",
    a: "B3 é estrutura em beco (poste na extremidade da cruzeta) para encabeçamento simples; B1 tangente, B2 ângulo, B4 encabeçamento duplo. (Estruturas Básicas, seção 6.5)",
    s: "92473 · 6.5",
  },
  {
    titulo: "Como é a estrutura T e a TE?",
    q: "estrutura t t1 t2 te 900mm fase central elevada cruzeta aco 280",
    a: "Na estrutura T (T1/T2) as fases são espaçadas de 900 mm, com a fase central elevada; a TE usa cruzeta de aço de 2,80 m. (Estruturas Básicas, seção 6.5)",
    s: "92473 · 6.5",
  },
  {
    titulo: "Como são as estruturas M e U?",
    q: "estrutura m m1 m4 u u1 u4",
    a: "As estruturas M (M1–M4) e U (U1–U4) seguem os tipos 1 a 4 (tangente, ângulo, encabeçamento simples e duplo), conforme os desenhos da seção 6.5. (Estruturas Básicas, seção 6.5)",
    s: "92473 · 6.5",
  },
  {
    titulo: "Quais os tamanhos de cruzeta usados nas estruturas?",
    q: "cruzeta tamanho 200 240 320 metros fixacao",
    a: "As cruzetas previstas são de 2,00 m, 2,40 m e 3,20 m, conforme a estrutura; a TE usa cruzeta de aço de 2,80 m. (Estruturas Básicas, seções 6.2 e 6.5)",
    s: "92473 · 6.2",
  },
  {
    titulo: "Onde ficam os afastamentos mínimos da rede primária?",
    q: "afastamentos minimos distancia seguranca rede primaria",
    a: "Os afastamentos mínimos da rede primária de condutores nus estão na seção 6.11 do manual de estruturas básicas. (Estruturas Básicas, seção 6.11)",
    s: "92473 · 6.11",
  },
  {
    titulo: "Como é feito o encabeçamento dos condutores?",
    q: "encabecamento condutor simples duplo estrutura tipo 3 4",
    a: "O encabeçamento simples corresponde às estruturas tipo 3 e o duplo às tipo 4 de cada família (ex.: B3 e B4 em beco; N3 e N4 na família N), conforme os desenhos da seção 6.5. (Estruturas Básicas, seção 6.5)",
    s: "92473 · 6.5",
  },
  {
    titulo: "Onde o neutro é fixado na estrutura (roldana)?",
    q: "neutro roldana fixacao estrutura poste",
    a: "A fixação do neutro na estrutura, com roldana, segue o desenho de cada família/tipo na seção 6.5 do manual de estruturas básicas — confira a posição no desenho da estrutura que será montada. (Estruturas Básicas, seção 6.5)",
    s: "92473 · 6.5",
  },
  {
    titulo: "Como trocar o transformador com talha?",
    q: "troca substituicao transformador talha corrente",
    a: "A substituição de transformador com talha está na seção 7.19 do manual de construção/manutenção desenergizada; siga também as tarefas preliminares, a APR e a desenergização/aterramento. (Redes Desenergizadas, seção 7.19)",
    s: "92483 · 7.19",
  },
  {
    titulo: "Qual a diferença entre manutenção leve e pesada?",
    q: "manutencao leve pesada construcao diferenca desenergizada",
    a: "Manutenção leve (seção 7) cobre conexões, estruturas, chaves e transformador; construção leve é a seção 8. Manutenção pesada (seção 9) envolve poste, equipamento e transformador, e a construção pesada é a seção 10. (Redes Desenergizadas, seções 7 a 10)",
    s: "92483 · 7",
  },
  {
    titulo: "Como é o teste da medição externa com elos 1H?",
    q: "medicao externa teste elo 1h 5 minutos vazio",
    a: "No teste da medição externa a vazio, se as chaves fusíveis se mantiverem fechadas com elos de 1H, observar o comportamento por 5 minutos. (Medição Externa, seção 1.1)",
    s: "88800 · 1.1",
  },
  {
    titulo: "Como instalar o baipasse na medição externa avariada?",
    q: "baipasse medicao externa avariado corte 40cm bucha instalar retirar",
    a: "A instalação e a retirada do baipasse em conjunto de medição externa avariado estão na seção 1.2; o corte deve ficar no mínimo a 40 cm da bucha. (Medição Externa, seção 1.2)",
    s: "88800 · 1.2",
  },
  {
    titulo: "Como fazer o corte de fornecimento?",
    q: "corte fornecimento cliente medidor ramal comercial",
    a: "O corte de fornecimento está na seção 7.3 do manual de tarefas técnicas comerciais, observadas as regras básicas e critérios de intervenção na medição da seção 6. (Tarefas Comerciais, seção 7.3)",
    s: "88802 · 7.3",
  },
  {
    titulo: "Como fazer a religação do cliente?",
    q: "religacao religar cliente fornecimento comercial",
    a: "A religação está na seção 7.4 do manual de tarefas técnicas comerciais. (Tarefas Comerciais, seção 7.4)",
    s: "88802 · 7.4",
  },
  {
    titulo: "Como retirar ou substituir ramal e medidor?",
    q: "retirada substituicao ramal medidor disjuntor",
    a: "Retirada de ramal/medidor: seção 7.5. Substituição de ramal/medidor/disjuntor: seção 7.6 do manual de tarefas técnicas comerciais. (Tarefas Comerciais, seções 7.5 e 7.6)",
    s: "88802 · 7.5",
  },
  {
    titulo: "O que é a inspeção de padrão de entrada e a triagem?",
    q: "inspecao padrao entrada triagem ligacao instalacao consumidora",
    a: "Inspeção de padrão de entrada: seção 7.1; ligação de instalação consumidora: seção 7.2; triagem: seção 7.10 do manual de tarefas técnicas comerciais. (Tarefas Comerciais, seções 7.1, 7.2 e 7.10)",
    s: "88802 · 7.1",
  },
  {
    titulo: "Quando usar a placa de interdição?",
    q: "placa interdicao seguranca manobra chave",
    a: "A placa de interdição faz parte das regras básicas de manobra (seção 6 do manual de manobras), junto com o movimento rápido e firme na operação das chaves. (Manobras, seção 6)",
    s: "88862 · 6",
  },
  {
    titulo: "O que fazer antes do serviço: APR e segurança?",
    q: "apr analise preliminar risco seguranca tarefas preliminares aterramento desenergizacao",
    a: "Antes do serviço em rede desenergizada: tarefas preliminares com APR, desenergização e aterramento, conforme o manual de construção/manutenção em redes desenergizadas até 34,5 kV. (Redes Desenergizadas, tarefas preliminares)",
    s: "92483 · 7",
  },
  {
    titulo: "Quais EPI usar na intervenção na medição?",
    q: "epi luvas protetor facial intervencao medicao regras basicas",
    a: "As regras básicas e os critérios de intervenção na medição, incluindo luvas e protetor facial, estão na seção 6 do manual de tarefas técnicas comerciais. (Tarefas Comerciais, seção 6)",
    s: "88802 · 6",
  },
];
