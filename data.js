// Dados completos do Treinamento Institucional de Integração — FiveM Roleplay
// Identidade 100% neutra e genérica (sem menção a unidades, batalhões ou corporações reais)

const TRAINING_DATA = {
  modules: [
    {
      id: 1,
      code: "MÓDULO 01",
      title: "Abertura — Mensagem de Boas-Vindas",
      subtitle: "Integração inicial à organização policial no FiveM Roleplay.",
      scene: "assets/images/scene_01_abertura.jpg",
      audio: "assets/audio/mod_01.mp3",
      duration: 54.62,
      type: "welcome",
      narration: [
        "Seja muito bem-vindo à nossa instituição.",
        "A partir deste momento, você inicia uma nova etapa dentro de uma organização que exige responsabilidade, comprometimento, disciplina e respeito à hierarquia.",
        "Ingressar na corporação significa assumir responsabilidades. Não basta vestir um uniforme ou portar uma identificação.",
        "É necessário conhecer as regras, respeitar os procedimentos e compreender que cada atitude representa a instituição.",
        "Durante este treinamento, você conhecerá as normas internas, os procedimentos operacionais, os limites de atuação, as ferramentas de comunicação e os critérios necessários para construir sua carreira.",
        "Preste atenção em cada módulo. O desconhecimento das regras não justifica seu descumprimento.",
        "Sua trajetória começa agora."
      ]
    },
    {
      id: 2,
      code: "MÓDULO 02",
      title: "Hierarquia e Disciplina",
      subtitle: "A base estrutural que organiza a corporação e orienta a conduta de cada integrante.",
      scene: "assets/images/scene_02_hierarquia.jpg",
      audio: "assets/audio/mod_02.mp3",
      duration: 49.68,
      type: "hierarchy",
      narration: [
        "Módulo de Hierarquia e Disciplina. Toda organização policial se sustenta sobre uma estrutura hierárquica clara.",
        "Como novo integrante, você deve respeitar seus superiores hierárquicos e cumprir determinações legítimas, sem tomar decisões administrativas ou operacionais além da sua competência.",
        "Respeite os instrutores durante todos os treinamentos e mantenha postura profissional dentro e fora de serviço.",
        "Nunca utilize sua patente para intimidar, constranger ou obter vantagens.",
        "Em caso de dúvidas ou problemas, procure a cadeia de comando e apresente discordâncias de forma respeitosa pelos canais apropriados.",
        "Lembre-se: a hierarquia organiza a instituição, mas não autoriza abusos de autoridade."
      ],
      duties: [
        "Respeitar todos os superiores hierárquicos.",
        "Cumprir determinações legítimas de seus superiores.",
        "Respeitar instrutores durante treinamentos teóricos e práticos.",
        "Manter postura profissional dentro e fora do serviço.",
        "Procurar a cadeia de comando quando tiver dúvidas ou problemas.",
        "Apresentar discordâncias de maneira respeitosa e pelos canais apropriados."
      ],
      limits: [
        "Não tomar decisões administrativas ou operacionais além de sua competência.",
        "Não utilizar a patente para intimidar, constranger ou obter vantagens pessoais.",
        "Compreender que a hierarquia organiza a instituição, mas não autoriza abusos de autoridade."
      ],
      quiz: {
        question: "Diante de uma dúvida operacional ou discordância sobre uma orientação, qual é a conduta correta do aluno?",
        options: [
          "Decidir por conta própria e informar depois.",
          "Procurar a cadeia de comando e apresentar a questão de forma respeitosa pelos canais apropriados.",
          "Ignorar a determinação e comentar apenas com colegas.",
          "Utilizar o cargo para impor sua opinião."
        ],
        correct: 1,
        explanation: "Toda dúvida ou discordância deve ser encaminhada respeitosamente pela cadeia de comando e pelos canais oficiais da instituição."
      }
    },
    {
      id: 3,
      code: "MÓDULO 03",
      title: "Regras de Patrulhamento",
      subtitle: "Normas obrigatórias de composição de equipe, uso de viaturas e supervisão de alunos.",
      scene: "assets/images/scene_03_patrulhamento.jpg",
      audio: "assets/audio/mod_03.mp3",
      duration: 59.66,
      type: "patrol",
      narration: [
        "Módulo de Regras de Patrulhamento. Atenção máxima às duas proibições fundamentais.",
        "Primeiro: é proibido patrulhar sozinho. Nenhum policial pode iniciar patrulhamento individualmente ou retirar viatura para assuntos particulares ou ocorrências por conta própria sem autorização.",
        "Sem contingente suficiente, permaneça na unidade aguardando formação de equipe ou orientação superior.",
        "Segundo: é proibido aluno patrulhar com outro aluno. Alunos não podem formar equipe apenas entre si; é obrigatória a presença de pelo menos um policial de cargo superior para acompanhamento, supervisão e segurança.",
        "Além disso, é proibido retirar viaturas sem autorização, usá-las para fins particulares, abandonar a equipe ou trocar de viatura sem comunicar a supervisão.",
        "Respeite os setores e mantenha comunicação constante com a central."
      ],
      otherRules: [
        "É proibido retirar viaturas sem autorização.",
        "É proibido utilizar viaturas para fins particulares.",
        "É proibido abandonar a equipe durante o serviço.",
        "É proibido trocar de viatura ou equipe sem comunicar a supervisão.",
        "É obrigatório respeitar a organização dos setores.",
        "Toda equipe deverá manter comunicação constante com a central.",
        "Qualquer situação excepcional deverá ser comunicada a um superior."
      ],
      quiz: {
        question: "Se dois alunos estiverem prontos na unidade e não houver outro policial de cargo superior disponível para compor a viatura, o que devem fazer?",
        options: [
          "Iniciar patrulhamento em dupla para não perder tempo.",
          "Sair em viaturas separadas para cobrir mais setores.",
          "Permanecer dentro da unidade aguardando formação de equipe com superior ou orientação do comando.",
          "Retirar a viatura apenas para rondas rápidas no entorno."
        ],
        correct: 2,
        explanation: "É proibido patrulhar sozinho e proibido aluno patrulhar apenas com outro aluno. A presença de pelo menos um policial de cargo superior é obrigatória."
      }
    },
    {
      id: 4,
      code: "MÓDULO 04",
      title: "Acesso a Áreas Restritas e Operações",
      subtitle: "Controle rigoroso de incursões em favelas e emprego do blindado Mike.",
      scene: "assets/images/scene_04_operacoes.jpg",
      audio: "assets/audio/mod_04.mp3",
      duration: 46.03,
      type: "restricted",
      narration: [
        "Módulo de Acesso a Áreas Restritas e Operações. O ingresso em favelas e áreas restritas sem autorização é terminantemente proibido.",
        "Não inicie incursões por iniciativa própria e não utilize viaturas para acessar áreas restritas sem autorização do comando competente.",
        "Denúncias ou informações isoladas não representam autorização automática para operações.",
        "Da mesma forma, é proibido utilizar o blindado Mike sem autorização ou realizar operações em favelas sem liberação prévia.",
        "O emprego de veículos especiais segue exclusivamente as determinações do comando e a organização prevista nas regras da cidade.",
        "Grave esta diretriz: iniciativa individual não substitui autorização do comando."
      ],
      favelaRules: [
        "É proibido adentrar favelas sem autorização.",
        "É proibido iniciar incursões por iniciativa própria.",
        "É proibido utilizar viaturas para entrar em áreas restritas sem autorização do comando competente.",
        "Denúncias ou informações isoladas não representam autorização automática para iniciar operações."
      ],
      mikeRules: [
        "É proibido utilizar o blindado Mike sem autorização.",
        "É proibido realizar operações em favelas sem autorização.",
        "O uso de veículos especiais deverá respeitar integralmente as determinações do comando.",
        "Toda operação deverá possuir autorização e organização prévias, conforme as regras da cidade."
      ],
      quiz: {
        question: "Uma denúncia anônima informando atividade criminosa em uma favela autoriza a equipe a entrar imediatamente com o blindado Mike?",
        options: [
          "Sim, desde que haja pelo menos dois policiais na viatura.",
          "Não. Denúncias isoladas não substituem a autorização prévia do comando para ingresso ou uso do blindado Mike.",
          "Sim, mas apenas durante o período noturno.",
          "Sim, se a equipe avisar a central depois de entrar."
        ],
        correct: 1,
        explanation: "Iniciativa individual não substitui autorização do comando. Tanto o ingresso em favelas quanto o uso do blindado Mike exigem autorização prévia."
      }
    },
    {
      id: 5,
      code: "MÓDULO 05",
      title: "Locais de Processamento",
      subtitle: "Proibição de acampamento e exceções estritamente previstas em regulamento.",
      scene: "assets/images/scene_04_operacoes.jpg",
      audio: "assets/audio/mod_05.mp3",
      duration: 34.27,
      type: "processing",
      narration: [
        "Módulo de Locais de Processamento. É expressamente proibido permanecer acampado em locais de processamento aguardando a chegada de criminosos, mesmo quando houver denúncias ou informações sobre atividades ilícitas.",
        "Existem apenas duas exceções: situações em que a ação possa ser iniciada fora do local de processamento, respeitando as regras da cidade, e casos de invasões realizadas conforme as condições previstas no regulamento interno.",
        "Denúncias isoladas nunca autorizam acampamentos ou permanência irregular nesses pontos."
      ],
      exceptions: [
        {
          title: "Exceção 1 — Ação Iniciada Fora do Local",
          desc: "Situações em que a ação policial possa ser iniciada fora do local de processamento, respeitando integralmente as regras da cidade."
        },
        {
          title: "Exceção 2 — Invasões Regulamentadas",
          desc: "Casos de invasões devidamente previstas e executadas conforme as regras e condições estabelecidas no regulamento interno."
        }
      ],
      quiz: {
        question: "Um policial recebe uma denúncia sobre atividade ilícita em um local de processamento. Ele pode ficar escondido aguardando a chegada de suspeitos?",
        options: [
          "Sim, desde que fique sem giroflex ligado.",
          "Não. É expressamente proibido permanecer acampado em locais de processamento, mesmo havendo denúncias.",
          "Sim, por até 15 minutos.",
          "Sim, se estiver acompanhado de um aluno."
        ],
        correct: 1,
        explanation: "Denúncias não autorizam acampamentos. Só há exceção para ações iniciadas fora do local (respeitando as regras da cidade) ou invasões previstas em regulamento."
      }
    },
    {
      id: 6,
      code: "MÓDULO 06",
      title: "Procedimento de Prisão",
      subtitle: "Fluxo operacional obrigatório desde a abordagem até o registro oficial da ocorrência.",
      scene: "assets/images/scene_05_delegacia.jpg",
      audio: "assets/audio/mod_06.mp3",
      duration: 36.50,
      type: "arrest",
      narration: [
        "Módulo de Procedimento de Prisão. O policial somente deve concluir a prisão após conduzir o indivíduo até o interior da delegacia e realizar a colocação do preso na cela, respeitando os procedimentos do servidor.",
        "A abordagem, por si só, não representa uma prisão concluída.",
        "Siga sempre a sequência obrigatória: abordagem, condução à delegacia, chegada à unidade, entrada do detido na cela e registro formal da ocorrência, comunicando a equipe e a central sempre que necessário."
      ],
      steps: [
        { num: "1", title: "Abordagem", desc: "Ação inicial padronizada e segura. Não equivale à conclusão da prisão." },
        { num: "2", title: "Condução", desc: "Transporte seguro do detido até a delegacia com comunicação à equipe/central." },
        { num: "3", title: "Chegada à Delegacia", desc: "Ingresso no interior da unidade seguindo o protocolo do servidor." },
        { num: "4", title: "Entrada na Cela", desc: "Colocação do preso na cela para conclusão efetiva da prisão." },
        { num: "5", title: "Registro da Ocorrência", desc: "Formalização obrigatória no canal APREENSÕES E PRISÕES no Discord." }
      ],
      quiz: {
        question: "Em que momento a prisão é considerada devidamente concluída?",
        options: [
          "No instante em que o suspeito é algemado na rua.",
          "Assim que o suspeito entra na viatura.",
          "Somente após conduzir o indivíduo ao interior da delegacia e colocá-lo na cela, respeitando os procedimentos e realizando o registro.",
          "Apenas quando o suspeito confessa a infração."
        ],
        correct: 2,
        explanation: "A abordagem não conclui a prisão. É obrigatório conduzir o indivíduo ao interior da delegacia, colocá-lo na cela e registrar a ocorrência."
      }
    },
    {
      id: 7,
      code: "MÓDULO 07",
      title: "Equipamentos e Limites de Armamento",
      subtitle: "Controle quantitativo rigoroso em serviço, em traje civil e infrações gravíssimas.",
      scene: "assets/images/scene_06_equipamentos.jpg",
      audio: "assets/audio/mod_07.mp3",
      duration: 56.69,
      type: "equipment",
      narration: [
        "Módulo de Equipamentos e Limites de Armamento. Cada policial possui limites rígidos de equipamentos.",
        "Em serviço e patrulhamento, são permitidos: uma arma de grosso calibre, uma pistola, uma algema, três coletes, trezentas munições de fuzil e cento e cinquenta munições de pistola.",
        "Fora de serviço, em traje civil, são permitidos: uma pistola, cinquenta munições de pistola, uma algema e um colete.",
        "Regra especial: somente é permitido portar armamento em traje civil quando o ponto de serviço estiver devidamente fechado.",
        "É proibido portar excesso de armas, munições ou coletes, usar equipamentos militares fora de serviço ou retirar materiais sem autorização.",
        "Posse irregular, desvio de materiais e corrupção são infrações gravíssimas, sujeitas a prisão administrativa no servidor e exoneração."
      ],
      onDuty: [
        { item: "Arma de grosso calibre (fuzil)", qty: "1 unidade" },
        { item: "Pistola", qty: "1 unidade" },
        { item: "Algema", qty: "1 unidade" },
        { item: "Coletes balísticos", qty: "3 unidades" },
        { item: "Munições de fuzil", qty: "300 munições" },
        { item: "Munições de pistola", qty: "150 munições" }
      ],
      offDuty: [
        { item: "Pistola", qty: "1 unidade" },
        { item: "Munições de pistola", qty: "50 munições" },
        { item: "Algema", qty: "1 unidade" },
        { item: "Colete balístico", qty: "1 unidade" }
      ],
      prohibitions: [
        "Andar com excesso de armas.",
        "Transportar munições acima dos limites permitidos.",
        "Acumular coletes além da quantidade autorizada.",
        "Transportar equipamentos policiais sem justificativa funcional.",
        "Utilizar equipamentos militares enquanto estiver fora de serviço.",
        "Guardar ou transportar equipamentos para utilização particular.",
        "Retirar materiais da instituição sem autorização."
      ],
      quiz: {
        question: "Qual é o limite exato permitido fora de serviço (traje civil) e qual a condição obrigatória?",
        options: [
          "1 fuzil, 1 pistola e 2 coletes, mesmo com ponto aberto.",
          "1 pistola, 50 munições de pistola, 1 algema e 1 colete — somente com o ponto de serviço devidamente fechado.",
          "1 pistola, 150 munições e 3 coletes, com ponto aberto ou fechado.",
          "Nenhum equipamento é permitido fora de serviço."
        ],
        correct: 1,
        explanation: "Fora de serviço (com ponto fechado), o limite é: 1 pistola, 50 munições de pistola, 1 algema e 1 colete."
      }
    },
    {
      id: 8,
      code: "MÓDULO 08",
      title: "Fardamento e Apresentação Pessoal",
      subtitle: "Padronização visual obrigatória da corporação para todos os cargos e patentes.",
      scene: "assets/images/scene_06_equipamentos.jpg",
      audio: "assets/audio/mod_08.mp3",
      duration: 37.63,
      type: "uniform",
      narration: [
        "Módulo de Fardamento e Apresentação Pessoal. O uso correto do uniforme é obrigatório para todos os integrantes, independentemente do cargo ou patente.",
        "Consulte obrigatoriamente os canais FARDAMENTO M, para o padrão masculino, e FARDAMENTO F, para o padrão feminino, no Discord oficial.",
        "É proibido usar fardamento não autorizado, misturar peças de uniformes diferentes, alterar o padrão visual sem autorização, utilizar acessórios incompatíveis ou patrulhar fora do traje autorizado."
      ],
      prohibitions: [
        "Utilizar fardamento não autorizado.",
        "Misturar peças de uniformes diferentes.",
        "Alterar o padrão visual sem autorização.",
        "Utilizar acessórios incompatíveis com a apresentação institucional.",
        "Patrulhar com traje diferente do autorizado."
      ],
      quiz: {
        question: "Onde o policial deve consultar o padrão oficial de fardamento antes de iniciar o serviço?",
        options: [
          "Apenas observando outros jogadores na rua.",
          "Nos canais obrigatórios do Discord: FARDAMENTO M (masculino) e FARDAMENTO F (feminino).",
          "Pode montar o próprio uniforme desde que seja de cor escura.",
          "Apenas oficiais precisam seguir o padrão de fardamento."
        ],
        correct: 1,
        explanation: "Todos os integrantes, independentemente do cargo, devem seguir rigorosamente o padrão publicado em FARDAMENTO M e FARDAMENTO F."
      }
    },
    {
      id: 9,
      code: "MÓDULO 09",
      title: "Discord e Canais Obrigatórios",
      subtitle: "Guia interativo completo de todos os canais institucionais e seus procedimentos.",
      scene: "assets/images/scene_07_central.jpg",
      audio: "assets/audio/mod_09.mp3",
      duration: 58.90,
      type: "discord",
      narration: [
        "Módulo de Discord e Canais Obrigatórios. O Discord é a ferramenta central de comunicação e controle da corporação.",
        "Leia integralmente o canal REGULAMENTO INTERNO. Registre todas as ocorrências no canal APREENSÕES E PRISÕES, pois ações não registradas podem deixar de contar para promoção.",
        "Informe afastamentos em AUSÊNCIA com início, retorno previsto e motivo, e sinalize sua volta em REMOVER AUSÊNCIA.",
        "Estude pelo canal MATERIAL DE ESTUDO e envie comprovantes de provas teóricas em SOLICITAR CORREÇÃO para validação de um instrutor.",
        "Consulte REQUISITOS PROMOÇÃO, peça cursos práticos em SOLICITAR CURSO, acompanhe ANÚNCIO CURSO, consulte VALORES CURSOS, envie comprovantes em REGISTRO PARA PAGAMENTO e, ao cumprir tudo, preencha o formulário em SOLICITAR PROMOÇÃO.",
        "Explore cada canal no painel interativo na tela."
      ],
      channels: [
        {
          id: "regulamento",
          name: "#REGULAMENTO-INTERNO",
          category: "Normas e Registros",
          tag: "Leitura Obrigatória",
          summary: "Documento oficial com todas as normas, proibições, responsabilidades, sanções e procedimentos da instituição.",
          points: [
            "É obrigatório realizar a leitura integral do documento disponível neste canal.",
            "O desconhecimento das regras não justifica seu descumprimento."
          ]
        },
        {
          id: "apreensoes",
          name: "#APREENSÕES-E-PRISÕES",
          category: "Normas e Registros",
          tag: "Registro Operacional",
          summary: "Todas as ocorrências, prisões e apreensões realizadas em serviço devem ser registradas neste canal.",
          points: [
            "Conferência das atividades realizadas e validação das ações do policial.",
            "Contabilização oficial dos requisitos de promoção.",
            "Acompanhamento do desempenho individual e da participação operacional.",
            "ATENÇÃO: Ações não registradas poderão deixar de ser contabilizadas para fins de promoção."
          ]
        },
        {
          id: "ausencia",
          name: "#AUSÊNCIA",
          category: "Controle de Efetivo",
          tag: "Comunicação Prévia",
          summary: "Canal destinado à comunicação formal de afastamento temporário do servidor.",
          points: [
            "Comunicar previamente ou assim que possível.",
            "Informar obrigatoriamente: Data de início da ausência.",
            "Informar obrigatoriamente: Data prevista de retorno.",
            "Informar obrigatoriamente: Motivo da ausência."
          ]
        },
        {
          id: "remover-ausencia",
          name: "#REMOVER-AUSÊNCIA",
          category: "Controle de Efetivo",
          tag: "Retorno ao Serviço",
          summary: "Utilizado imediatamente ao retornar às atividades operacionais na instituição.",
          points: [
            "Seguir rigorosamente o modelo de mensagem disponibilizado no canal.",
            "Informar oficialmente que está de volta ao serviço ativo."
          ]
        },
        {
          id: "material",
          name: "#MATERIAL-DE-ESTUDO",
          category: "Ensino e Capacitação",
          tag: "Preparação Teórica",
          summary: "Repositório de documentos, apostilas, materiais didáticos e arquivos necessários para preparação.",
          points: [
            "O aluno deve estudar todo o conteúdo disponibilizado antes de solicitar avaliações teóricas."
          ]
        },
        {
          id: "correcao",
          name: "#SOLICITAR-CORREÇÃO",
          category: "Ensino e Capacitação",
          tag: "Validação Teórica",
          summary: "Canal para envio do comprovante de resultado após concluir uma avaliação teórica.",
          points: [
            "Um instrutor verifica: autenticidade do resultado, pontuação alcançada, nota mínima exigida e aprovação ou reprovação.",
            "Somente após a validação do instrutor o curso será considerado concluído."
          ]
        },
        {
          id: "req-promocao",
          name: "#REQUISITOS-PROMOÇÃO",
          category: "Carreira e Cursos",
          tag: "Critérios Oficiais",
          summary: "Apresenta todos os critérios obrigatórios para progressão de cargo na corporação.",
          points: [
            "Quantidade de ações exigidas e pontuação mínima.",
            "Cursos teóricos e cursos práticos obrigatórios.",
            "Requisitos de desempenho e critérios específicos de cada cargo.",
            "ATENÇÃO: Atingir apenas a quantidade de ações não garante promoção automática."
          ]
        },
        {
          id: "solicitar-curso",
          name: "#SOLICITAR-CURSO",
          category: "Carreira e Cursos",
          tag: "Cursos Práticos",
          summary: "Canal para formalizar o interesse em realizar um curso prático.",
          points: [
            "Solicitar o curso desejado seguindo o formato do canal.",
            "Após a solicitação, aguardar o contato de um instrutor responsável."
          ]
        },
        {
          id: "anuncio-curso",
          name: "#ANÚNCIO-CURSO",
          category: "Carreira e Cursos",
          tag: "Agenda de Turmas",
          summary: "Divulgação oficial das turmas e cursos práticos abertos pelos instrutores.",
          points: [
            "Informa: nome do curso, data, horário, requisitos e orientações de participação.",
            "O policial deve acompanhar os anúncios e comparecer pontualmente quando inscrito."
          ]
        },
        {
          id: "valores-cursos",
          name: "#VALORES-CURSOS",
          category: "Financeiro de Cursos",
          tag: "Tabela Oficial",
          summary: "Tabela oficial com os valores de cada curso prático dentro do jogo.",
          points: [
            "Os pagamentos devem ser realizados diretamente ao instrutor responsável pela aplicação do curso, conforme as regras financeiras da cidade."
          ]
        },
        {
          id: "registro-pagamento",
          name: "#REGISTRO-PARA-PAGAMENTO",
          category: "Financeiro de Cursos",
          tag: "Comprovante",
          summary: "Canal para envio do comprovante após efetuar pagamento em dinheiro ou PIX no jogo.",
          points: [
            "Enviar o comprovante para registro e conferência institucional.",
            "Não considerar um pagamento como validado antes da confirmação conforme o procedimento interno."
          ]
        },
        {
          id: "solicitar-promocao",
          name: "#SOLICITAR-PROMOÇÃO",
          category: "Carreira e Cursos",
          tag: "Formulário Oficial",
          summary: "Canal para solicitar formalmente a avaliação de promoção após cumprir 100% dos requisitos.",
          points: [
            "Preencher o formulário disponibilizado no canal somente após cumprir integralmente os requisitos.",
            "Aguardar a análise de um oficial.",
            "A promoção só é efetivada após conferência e aprovação do comando competente."
          ]
        }
      ],
      quiz: {
        question: "Qual canal deve ser usado para enviar o comprovante de pagamento de um curso prático realizado no jogo?",
        options: [
          "#VALORES-CURSOS",
          "#REGISTRO-PARA-PAGAMENTO",
          "#SOLICITAR-CORREÇÃO",
          "#ANÚNCIO-CURSO"
        ],
        correct: 1,
        explanation: "A tabela fica em VALORES CURSOS, mas o comprovante de pagamento (dinheiro ou PIX in-game) deve ser enviado em REGISTRO PARA PAGAMENTO."
      }
    },
    {
      id: 10,
      code: "MÓDULO 10",
      title: "Cursos e Desenvolvimento Profissional",
      subtitle: "Fluxos obrigatórios de capacitação teórica e prática para evolução na corporação.",
      scene: "assets/images/scene_07_central.jpg",
      audio: "assets/audio/mod_10.mp3",
      duration: 43.08,
      type: "courses",
      narration: [
        "Módulo de Cursos e Desenvolvimento Profissional. Sua evolução depende de estudo, treinamento e aprovação.",
        "Nos cursos teóricos, estude o material disponibilizado, realize a avaliação, envie o comprovante em SOLICITAR CORREÇÃO e aguarde a validação e o registro por um instrutor.",
        "Nos cursos práticos, faça o pedido em SOLICITAR CURSO, acompanhe os anúncios, agende com um instrutor, participe da atividade, realize a avaliação prática e efetue o pagamento conforme a tabela de VALORES CURSOS, enviando o comprovante em REGISTRO PARA PAGAMENTO.",
        "Todos os cursos obrigatórios devem ser concluídos antes de solicitar promoção."
      ],
      theoretical: [
        "Estudo do material disponibilizado em MATERIAL DE ESTUDO.",
        "Realização da avaliação teórica.",
        "Envio do comprovante do resultado no canal SOLICITAR CORREÇÃO.",
        "Validação por um instrutor (autenticidade, pontuação e nota mínima).",
        "Registro oficial da aprovação."
      ],
      practical: [
        "Solicitação do curso desejado no canal SOLICITAR CURSO.",
        "Acompanhamento das turmas em ANÚNCIO CURSO.",
        "Agendamento com um instrutor responsável.",
        "Participação pontual na atividade prática.",
        "Realização da avaliação prática.",
        "Registro e validação da conclusão pelo instrutor.",
        "Pagamento conforme VALORES CURSOS e envio do comprovante em REGISTRO PARA PAGAMENTO."
      ],
      quiz: {
        question: "Quando um curso teórico é considerado oficialmente concluído?",
        options: [
          "Imediatamente após clicar em enviar na prova.",
          "Somente após enviar o comprovante em SOLICITAR CORREÇÃO e receber a validação de um instrutor.",
          "Assim que o aluno termina de ler o material de estudo.",
          "Basta informar verbalmente a um colega."
        ],
        correct: 1,
        explanation: "A conclusão de curso teórico exige envio do comprovante em SOLICITAR CORREÇÃO e validação formal por um instrutor."
      }
    },
    {
      id: 11,
      code: "MÓDULO 11",
      title: "Promoções e Progressão na Carreira",
      subtitle: "Mérito, comprometimento e os cinco passos obrigatórios para evoluir na instituição.",
      scene: "assets/images/scene_02_hierarquia.jpg",
      audio: "assets/audio/mod_11.mp3",
      duration: 47.45,
      type: "promotions",
      narration: [
        "Módulo de Promoções e Progressão na Carreira. A promoção é consequência de mérito, comprometimento e cumprimento integral dos requisitos.",
        "Não existe promoção automática apenas por tempo de serviço ou quantidade de prisões.",
        "Cumpra a quantidade mínima de ações, registre corretamente suas ocorrências, conclua os cursos teóricos e práticos, mantenha boa conduta, respeite a hierarquia e esteja sem pendências administrativas.",
        "Siga os cinco passos: consulte REQUISITOS PROMOÇÃO, confira cada item, preencha o formulário em SOLICITAR PROMOÇÃO, aguarde a análise de um oficial e espere a decisão e o registro oficial."
      ],
      requirements: [
        "Cumprir a quantidade mínima de ações exigidas.",
        "Registrar corretamente todas as ocorrências em APREENSÕES E PRISÕES.",
        "Concluir todos os cursos teóricos obrigatórios.",
        "Concluir todos os cursos práticos obrigatórios.",
        "Obter todas as aprovações e validações necessárias.",
        "Manter boa conduta dentro e fora do serviço.",
        "Respeitar rigorosamente a hierarquia.",
        "Não possuir pendências administrativas impeditivas, conforme o regulamento."
      ],
      steps: [
        { num: "1", title: "Consultar", desc: "Verificar o canal REQUISITOS PROMOÇÃO." },
        { num: "2", title: "Conferir", desc: "Checar se 100% dos requisitos foram cumpridos." },
        { num: "3", title: "Solicitar", desc: "Preencher o formulário em SOLICITAR PROMOÇÃO." },
        { num: "4", title: "Análise", desc: "Aguardar a análise criteriosa de um oficial." },
        { num: "5", title: "Aprovação", desc: "Aguardar decisão e registro oficial do comando." }
      ],
      quiz: {
        question: "Atingir a quantidade mínima de prisões garante promoção automática?",
        options: [
          "Sim, a promoção ocorre automaticamente no mesmo dia.",
          "Não. Promoção exige cumprimento de todos os requisitos, cursos, boa conduta, solicitação formal e aprovação de um oficial/comando.",
          "Sim, desde que o policial tenha mais de 7 dias na corporação.",
          "Sim, o policial pode atualizar o próprio cargo no Discord."
        ],
        correct: 1,
        explanation: "Não existe promoção automática por tempo de serviço ou número de prisões. É necessário cumprir todos os requisitos e aguardar análise e aprovação."
      }
    },
    {
      id: 12,
      code: "MÓDULO 12",
      title: "Conduta e Responsabilidade",
      subtitle: "Ética institucional, integridade profissional e respeito integral às regras do FiveM Roleplay.",
      scene: "assets/images/scene_08_encerramento.jpg",
      audio: "assets/audio/mod_12.mp3",
      duration: 40.30,
      type: "conduct",
      narration: [
        "Módulo de Conduta e Responsabilidade. Todo policial deve agir com maturidade, profissionalismo e respeito aos cidadãos e colegas.",
        "São estritamente proibidos o abuso de autoridade, a corrupção, o favorecimento, o uso ou compartilhamento de informações internas restritas, o desrespeito a instrutores e superiores e o abandono de serviço sem comunicação.",
        "Também é proibido forjar ocorrências, prisões, apreensões ou comprovantes, bem como explorar bugs ou falhas do servidor.",
        "Respeite sempre as regras gerais do FiveM Roleplay, evitando qualquer atitude antirroleplay ou metagaming."
      ],
      obligations: [
        "Respeito constante aos cidadãos em toda interação.",
        "Respeito e cooperação com todos os colegas de corporação.",
        "Agir com maturidade, profissionalismo e responsabilidade.",
        "Respeitar rigorosamente as regras gerais do FiveM Roleplay."
      ],
      prohibitions: [
        "Abuso de autoridade em qualquer circunstância.",
        "Corrupção ou favorecimento indevido.",
        "Utilizar informações internas para benefício próprio.",
        "Compartilhar informações restritas da instituição.",
        "Desrespeitar instrutores e superiores hierárquicos.",
        "Abandonar o serviço sem comunicação prévia.",
        "Forjar ocorrências, prisões, apreensões ou comprovantes.",
        "Utilizar bugs ou falhas do servidor para obter vantagens.",
        "Atitudes antirroleplay (Anti-RP) e metagaming, conforme as normas da cidade."
      ],
      quiz: {
        question: "Forjar um comprovante de ocorrência para acelerar a promoção configura:",
        options: [
          "Uma prática aceita se o policial estiver ocupado.",
          "Uma conduta estritamente proibida e grave, sujeita a rigorosas medidas disciplinares.",
          "Um erro leve sem consequências.",
          "Algo permitido apenas para alunos."
        ],
        correct: 1,
        explanation: "Forjar ocorrências, prisões, apreensões ou comprovantes é expressamente proibido e tratado com rigor disciplinar."
      }
    },
    {
      id: 13,
      code: "MÓDULO 13",
      title: "Medidas Disciplinares",
      subtitle: "Escala de sanções internas da organização e do servidor, apuração e direito de defesa.",
      scene: "assets/images/scene_05_delegacia.jpg",
      audio: "assets/audio/mod_13.mp3",
      duration: 48.07,
      type: "discipline",
      narration: [
        "Módulo de Medidas Disciplinares. O descumprimento das normas internas da organização e do servidor gera consequências proporcionais à gravidade e à reincidência.",
        "As medidas disciplinares incluem orientação verbal, advertência formal, suspensão, rebaixamento de cargo, afastamento de funções, prisão no contexto do servidor quando aplicável e exoneração.",
        "Infrações leves podem receber medidas educativas, enquanto reincidências, fraudes, corrupção, desvios de equipamentos e abuso de autoridade são tratados com rigor.",
        "Toda apuração respeita o procedimento disciplinar interno, garantindo ao policial os canais apropriados para defesa ou revisão."
      ],
      sanctions: [
        { level: "1", name: "Orientação Verbal", desc: "Medida educativa aplicável a desvios iniciais ou leves." },
        { level: "2", name: "Advertência Formal", desc: "Registro administrativo formal no histórico interno." },
        { level: "3", name: "Suspensão", desc: "Afastamento temporário das atividades operacionais." },
        { level: "4", name: "Rebaixamento de Cargo", desc: "Redução hierárquica em razão da gravidade ou reincidência." },
        { level: "5", name: "Afastamento de Funções", desc: "Retirada de atribuições específicas ou setoriais." },
        { level: "6", name: "Prisão no Contexto do Servidor", desc: "Sanção administrativa/operacional no ambiente do servidor, quando aplicável." },
        { level: "7", name: "Exoneração", desc: "Desligamento definitivo da corporação em casos graves ou reincidentes." }
      ],
      principles: [
        "Infrações leves poderão receber medidas educativas.",
        "Infrações reincidentes poderão gerar sanções progressivamente mais severas.",
        "Fraudes, corrupção, desvios de equipamentos e abuso de autoridade serão tratados com rigor.",
        "Toda apuração respeita a competência dos responsáveis e o procedimento disciplinar interno.",
        "O policial pode utilizar os canais apropriados para apresentar defesa ou solicitar revisão de decisão.",
        "Nota institucional: todas as medidas são regras internas da organização e do servidor de FiveM Roleplay, não configurando legislação real."
      ],
      quiz: {
        question: "Caso um policial considere necessária a revisão de uma medida disciplinar interna, o que deve fazer?",
        options: [
          "Discutir publicamente no chat geral ou abandonar o serviço.",
          "Utilizar os canais apropriados da instituição para apresentar sua defesa ou solicitar revisão conforme o procedimento interno.",
          "Ignorar a punição e continuar patrulhando.",
          "Ameaçar colegas ou instrutores."
        ],
        correct: 1,
        explanation: "O procedimento disciplinar interno prevê canais apropriados para apresentação de defesa e solicitação de revisão de forma respeitosa."
      }
    },
    {
      id: 14,
      code: "MÓDULO 14",
      title: "Situações Práticas — Simulações Interativas",
      subtitle: "Aplique as normas aprendidas em 8 cenários operacionais reais do dia a dia na corporação.",
      scene: "assets/images/scene_03_patrulhamento.jpg",
      audio: "assets/audio/mod_14.mp3",
      duration: 34.30,
      type: "simulations",
      narration: [
        "Módulo de Situações Práticas e Avaliação Final. Agora é o momento de colocar em prática tudo o que você aprendeu.",
        "Analise com atenção cada cenário operacional nas oito simulações interativas a seguir e selecione a conduta correta.",
        "Ao concluir as simulações, você avançará para a avaliação final obrigatória com quinze questões de múltipla escolha e pontuação mínima de oitenta por cento para aprovação.",
        "Concentre-se e demonstre seu domínio das normas da instituição."
      ],
      scenarios: [
        {
          id: 1,
          title: "Situação 1 — Contingente Insuficiente",
          context: "Um aluno está sozinho na unidade e não existe contingente suficiente para formar equipe de patrulhamento.",
          question: "O que o aluno deve fazer?",
          options: [
            "Retirar uma viatura e iniciar patrulhamento sozinho para demonstrar proatividade.",
            "Permanecer dentro da unidade e aguardar a formação de uma equipe ou autorização/orientação superior.",
            "Sair a pé para fazer abordagens próximas à delegacia.",
            "Pegar uma viatura descaracterizada para assuntos particulares."
          ],
          correct: 1,
          explanation: "É proibido patrulhar sozinho. Sem contingente suficiente, o policial deve permanecer dentro da unidade aguardando formação de equipe ou orientação superior."
        },
        {
          id: 2,
          title: "Situação 2 — Patrulhamento Entre Alunos",
          context: "Dois alunos desejam iniciar patrulhamento juntos, em uma mesma viatura, sem a presença de nenhum policial de cargo superior.",
          question: "Essa formação é permitida?",
          options: [
            "Sim, porque são duas pessoas e ninguém estará sozinho.",
            "Não. É obrigatória a presença de pelo menos um policial de cargo superior na equipe.",
            "Sim, desde que avisem no rádio.",
            "Sim, apenas durante o período diurno."
          ],
          correct: 1,
          explanation: "É expressamente proibido aluno patrulhar apenas com outro aluno. A presença de pelo menos um policial de cargo superior é obrigatória para supervisão e segurança."
        },
        {
          id: 3,
          title: "Situação 3 — Denúncia em Favela",
          context: "Um policial em patrulhamento recebe uma denúncia sobre atividades ilícitas ocorrendo dentro de uma favela.",
          question: "Ele pode adentrar imediatamente a área com sua viatura?",
          options: [
            "Sim, a denúncia já funciona como autorização automática.",
            "Não. É necessária autorização prévia do comando competente.",
            "Sim, desde que entre sem acionar a sirene.",
            "Sim, se a equipe tiver três integrantes."
          ],
          correct: 1,
          explanation: "Denúncias isoladas não representam autorização automática. É proibido adentrar favelas ou iniciar incursões sem autorização do comando."
        },
        {
          id: 4,
          title: "Situação 4 — Uso do Blindado Mike",
          context: "Um policial deseja retirar e utilizar o blindado Mike para realizar uma operação sem autorização do comando.",
          question: "Qual é o enquadramento correto dessa conduta?",
          options: [
            "É permitido se o policial já tiver mais de uma semana na corporação.",
            "É proibido. O uso do blindado Mike e operações dependem de autorização e determinação do comando.",
            "É permitido caso seja apenas para patrulhamento preventivo.",
            "É permitido se o policial informar após o término da operação."
          ],
          correct: 1,
          explanation: "É expressamente proibido utilizar o blindado Mike ou realizar operações em áreas restritas sem autorização prévia do comando."
        },
        {
          id: 5,
          title: "Situação 5 — Porte em Traje Civil",
          context: "Um policial está fora de serviço, com o ponto devidamente fechado, e deseja portar armamento em traje civil.",
          question: "O que é permitido nessa situação?",
          options: [
            "Portar fuzil, pistola e 3 coletes normalmente.",
            "Portar somente os equipamentos previstos para traje civil (1 pistola, 50 munições de pistola, 1 algema e 1 colete), respeitando os limites autorizados.",
            "Portar 1 pistola com 150 munições e 2 coletes.",
            "Não pode portar nada, mesmo com ponto fechado."
          ],
          correct: 1,
          explanation: "Com o ponto de serviço devidamente fechado, é permitido portar apenas o limite de traje civil: 1 pistola, 50 munições de pistola, 1 algema e 1 colete."
        },
        {
          id: 6,
          title: "Situação 6 — Prisão Sem Registro no Discord",
          context: "Um policial conduziu um suspeito à delegacia e o colocou na cela, porém não registrou a ocorrência no canal APREENSÕES E PRISÕES no Discord.",
          question: "O procedimento de registro está completo?",
          options: [
            "Sim, colocar na cela já encerra tudo.",
            "Não. Todas as ocorrências, prisões e apreensões devem ser registradas no canal específico do Discord.",
            "Sim, desde que o colega da viatura lembre do ocorrido.",
            "O registro só é obrigatório para apreensões de grande porte."
          ],
          correct: 1,
          explanation: "Todas as ocorrências, prisões e apreensões devem ser registradas em APREENSÕES E PRISÕES. Sem registro, a ação pode não ser contabilizada para promoção."
        },
        {
          id: 7,
          title: "Situação 7 — Validação de Prova Teórica",
          context: "Um policial concluiu uma avaliação teórica e obteve a nota mínima exigida no formulário.",
          question: "O curso já está oficialmente validado?",
          options: [
            "Sim, imediatamente ao ver a nota na tela.",
            "Somente após o envio do comprovante no canal SOLICITAR CORREÇÃO e a validação formal de um instrutor.",
            "Sim, se o policial salvar um print no próprio computador.",
            "Sim, após 24 horas automaticamente."
          ],
          correct: 1,
          explanation: "O curso teórico só é considerado concluído após o envio do comprovante em SOLICITAR CORREÇÃO e a validação por um instrutor."
        },
        {
          id: 8,
          title: "Situação 8 — Alteração de Cargo Após Requisitos",
          context: "Um policial cumpriu todas as ações, cursos teóricos e cursos práticos exigidos para o próximo cargo.",
          question: "Ele pode alterar seu cargo por conta própria ou se declarar promovido?",
          options: [
            "Sim, pois todos os requisitos já foram cumpridos.",
            "Não. Deve preencher o formulário em SOLICITAR PROMOÇÃO e aguardar análise, decisão e aprovação de um oficial/comando.",
            "Sim, desde que comunique no canal de avisos.",
            "Sim, se pedir a outro aluno para confirmar."
          ],
          correct: 1,
          explanation: "A promoção jamais é automática ou autoaplicada. É obrigatório preencher SOLICITAR PROMOÇÃO e aguardar análise e aprovação do comando competente."
        }
      ]
    },
    {
      id: 15,
      code: "MÓDULO 15",
      title: "Avaliação Final Obrigatória",
      subtitle: "15 questões de múltipla escolha abrangendo todos os temas do treinamento. Pontuação mínima configurável (padrão: 80%).",
      scene: "assets/images/scene_07_central.jpg",
      audio: null,
      duration: 0,
      type: "exam",
      questions: [
        {
          id: 1,
          topic: "Hierarquia",
          question: "Sobre a estrutura hierárquica da instituição, assinale a alternativa correta:",
          options: [
            "A hierarquia autoriza o superior a constranger subordinados para manter ordem.",
            "A hierarquia organiza a instituição, exige cumprimento de determinações legítimas e não autoriza abusos de autoridade.",
            "O aluno pode tomar decisões administrativas sempre que julgar necessário.",
            "Discordâncias devem ser resolvidas com discussões abertas durante o patrulhamento."
          ],
          correct: 1
        },
        {
          id: 2,
          topic: "Patrulhamento",
          question: "Qual é a norma obrigatória quando não há contingente suficiente para iniciar o patrulhamento?",
          options: [
            "Iniciar patrulhamento individualmente em setores tranquilos.",
            "Retirar uma viatura para resolver assuntos particulares até chegar reforço.",
            "Permanecer dentro da unidade aguardando a formação de equipe ou orientação de um superior.",
            "Sair sozinho apenas para atender denúncias."
          ],
          correct: 2
        },
        {
          id: 3,
          topic: "Supervisão de Alunos",
          question: "Por que é proibido um aluno patrulhar exclusivamente com outro aluno?",
          options: [
            "Porque não há viaturas suficientes na garagem.",
            "Porque é obrigatória a presença de pelo menos um policial de cargo superior para acompanhamento, orientação, supervisão e segurança.",
            "Porque alunos só podem patrulhar em duplas durante a madrugada.",
            "Porque alunos não podem utilizar o rádio da central."
          ],
          correct: 1
        },
        {
          id: 4,
          topic: "Acesso a Áreas Restritas",
          question: "Em relação ao acesso a favelas e áreas restritas, qual afirmação está correta?",
          options: [
            "Denúncias isoladas funcionam como autorização automática para incursão.",
            "É proibido adentrar favelas ou iniciar incursões sem autorização prévia do comando competente.",
            "Qualquer viatura pode entrar desde que esteja com dois policiais.",
            "A iniciativa individual substitui a autorização do comando em emergências."
          ],
          correct: 1
        },
        {
          id: 5,
          topic: "Uso do Blindado",
          question: "Sobre a utilização do blindado Mike, assinale a alternativa correta:",
          options: [
            "Pode ser retirado por qualquer policial em patrulhamento comum.",
            "É proibido utilizar o blindado Mike sem autorização; seu emprego respeita exclusivamente as determinações e organização prévia do comando.",
            "Pode ser usado em favelas sem autorização se houver denúncia.",
            "É liberado automaticamente para alunos acompanhados."
          ],
          correct: 1
        },
        {
          id: 6,
          topic: "Locais de Processamento",
          question: "Sobre a permanência em locais de processamento, qual alternativa reflete a norma correta?",
          options: [
            "É permitido acampar aguardando criminosos sempre que houver denúncia.",
            "É proibido acampar nesses locais; exceções aplicam-se apenas a ações iniciadas fora do local (conforme regras da cidade) ou invasões previstas em regulamento.",
            "É permitido permanecer oculto por até 30 minutos.",
            "Não existem restrições para patrulhamento em locais de processamento."
          ],
          correct: 1
        },
        {
          id: 7,
          topic: "Procedimentos de Prisão",
          question: "Qual é a sequência correta do procedimento de prisão?",
          options: [
            "Abordagem → Conclusão da prisão no local → Liberação.",
            "Abordagem → Condução à delegacia → Chegada à delegacia → Entrada do preso na cela → Registro da ocorrência.",
            "Abordagem → Registro no Discord → Condução opcional.",
            "Condução → Registro no Discord sem colocar na cela."
          ],
          correct: 1
        },
        {
          id: 8,
          topic: "Limites de Equipamentos",
          question: "Quais são as quantidades máximas permitidas EM SERVIÇO / PATRULHAMENTO?",
          options: [
            "2 fuzis, 2 pistolas, 5 coletes e 500 munições.",
            "1 arma de grosso calibre, 1 pistola, 1 algema, 3 coletes, 300 munições de fuzil e 150 munições de pistola.",
            "1 pistola, 50 munições, 1 algema e 1 colete.",
            "1 arma de grosso calibre, 1 pistola, 2 algemas e 4 coletes."
          ],
          correct: 1
        },
        {
          id: 9,
          topic: "Fardamento",
          question: "Sobre fardamento e apresentação pessoal, assinale a regra correta:",
          options: [
            "Peças de diferentes uniformes podem ser misturadas livremente.",
            "É obrigatório consultar FARDAMENTO M / FARDAMENTO F no Discord e manter o padrão autorizado independentemente do cargo ou patente.",
            "Acessórios pessoais são livres durante o patrulhamento.",
            "Apenas alunos precisam seguir o fardamento oficial."
          ],
          correct: 1
        },
        {
          id: 10,
          topic: "Registros no Discord",
          question: "Qual é a consequência prevista caso o policial não registre suas ocorrências no canal APREENSÕES E PRISÕES?",
          options: [
            "Nenhuma, o sistema contabiliza automaticamente sem registro.",
            "As ações não registradas poderão deixar de ser contabilizadas para fins de promoção e validação operacional.",
            "O policial recebe bônus por agilidade.",
            "O registro pode ser substituído por mensagem privada a um colega."
          ],
          correct: 1
        },
        {
          id: 11,
          topic: "Ausências",
          question: "Ao precisar se ausentar do servidor e posteriormente retornar, quais canais devem ser utilizados?",
          options: [
            "Apenas avisar no rádio antes de sair.",
            "Comunicar em AUSÊNCIA (com início, retorno previsto e motivo) e, ao voltar, utilizar REMOVER AUSÊNCIA seguindo o modelo do canal.",
            "Enviar mensagem apenas em SOLICITAR PROMOÇÃO.",
            "Não é necessário comunicar ausências."
          ],
          correct: 1
        },
        {
          id: 12,
          topic: "Cursos",
          question: "Como funciona a conclusão de cursos práticos na corporação?",
          options: [
            "Basta assistir a um vídeo sem avaliação.",
            "Solicitar em SOLICITAR CURSO, acompanhar ANÚNCIO CURSO, agendar e concluir a atividade/avaliação com instrutor, pagar conforme VALORES CURSOS e enviar comprovante em REGISTRO PARA PAGAMENTO.",
            "Pagar diretamente na recepção sem comprovar no Discord.",
            "Cursos práticos são opcionais para promoção."
          ],
          correct: 1
        },
        {
          id: 13,
          topic: "Promoções",
          question: "Assinale a afirmação correta sobre progressão na carreira:",
          options: [
            "A promoção é automática ao completar o número mínimo de prisões.",
            "A promoção depende de mérito, cumprimento integral de ações, registros, cursos teóricos e práticos, boa conduta, formulário em SOLICITAR PROMOÇÃO e aprovação de oficial/comando.",
            "O tempo de serviço substitui os cursos obrigatórios.",
            "Pendências administrativas não interferem na promoção."
          ],
          correct: 1
        },
        {
          id: 14,
          topic: "Disciplina",
          question: "Sobre medidas disciplinares na instituição, é correto afirmar que:",
          options: [
            "Todas as infrações recebem exatamente a mesma punição.",
            "Seguem regras internas da organização e do servidor, variando conforme gravidade e reincidência (da orientação verbal até exoneração), com canais apropriados para defesa.",
            "Baseiam-se em códigos penais reais fora do servidor.",
            "Fraudes e desvios de equipamentos recebem apenas orientação verbal."
          ],
          correct: 1
        },
        {
          id: 15,
          topic: "Conduta Profissional",
          question: "Qual das condutas abaixo é estritamente proibida ao integrante da corporação?",
          options: [
            "Manter comunicação com a central durante o patrulhamento.",
            "Portar armamento em traje civil com o ponto de serviço ainda aberto, explorar bugs, praticar metagaming ou forjar ocorrências.",
            "Consultar o regulamento interno no Discord.",
            "Solicitar correção de prova teórica ao instrutor."
          ],
          correct: 1
        }
      ]
    },
    {
      id: 16,
      code: "MÓDULO 16",
      title: "Encerramento — Mensagem Final",
      subtitle: "Conclusão do treinamento inicial de integração institucional.",
      scene: "assets/images/scene_08_encerramento.jpg",
      audio: "assets/audio/mod_16.mp3",
      duration: 48.26,
      type: "closing",
      narration: [
        "Você concluiu o treinamento inicial de integração.",
        "A partir de agora, é sua responsabilidade aplicar o conhecimento adquirido e respeitar integralmente as normas da instituição.",
        "Lembre-se: uma boa carreira não é construída apenas por patentes, mas por disciplina, comprometimento, conhecimento e respeito.",
        "Não tenha pressa para crescer. Aprenda, pratique, respeite seus superiores e demonstre diariamente que está preparado para assumir novas responsabilidades.",
        "A instituição precisa de integrantes comprometidos, não apenas de pessoas que desejam ocupar cargos.",
        "Seja profissional. Seja disciplinado. Honre sua função.",
        "Bem-vindo à instituição."
      ]
    }
  ],

  quickRules: [
    { category: "Patrulhamento", prohibited: true, title: "PROIBIDO PATRULHAR SOZINHO", desc: "Nenhum policial pode iniciar patrulhamento individualmente ou retirar viatura para assuntos particulares ou ocorrências por iniciativa própria sem autorização. Sem contingente, permaneça na unidade." },
    { category: "Patrulhamento", prohibited: true, title: "PROIBIDO ALUNO PATRULHAR COM OUTRO ALUNO", desc: "É obrigatória a presença de pelo menos um policial de cargo superior na equipe de patrulhamento." },
    { category: "Áreas Restritas", prohibited: true, title: "PROIBIDO ENTRAR EM FAVELAS OU USAR BLINDADO MIKE SEM AUTORIZAÇÃO", desc: "Iniciativa individual não substitui autorização do comando. Denúncias isoladas não representam autorização automática." },
    { category: "Processamento", prohibited: true, title: "PROIBIDO ACAMPAR EM LOCAIS DE PROCESSAMENTO", desc: "Mesmo com denúncias. Exceções apenas para ações iniciadas fora do local (conforme regras da cidade) ou invasões previstas em regulamento." },
    { category: "Prisão", prohibited: false, title: "CONCLUSÃO DA PRISÃO SOMENTE NA CELA", desc: "Abordagem → Condução → Chegada à Delegacia → Entrada na Cela → Registro em APREENSÕES E PRISÕES." },
    { category: "Equipamentos", prohibited: false, title: "LIMITES EM SERVIÇO", desc: "1 arma de grosso calibre, 1 pistola, 1 algema, 3 coletes, 300 munições de fuzil, 150 munições de pistola." },
    { category: "Equipamentos", prohibited: false, title: "LIMITES FORA DE SERVIÇO (TRAJE CIVIL)", desc: "1 pistola, 50 munições de pistola, 1 algema, 1 colete — SOMENTE com o ponto de serviço devidamente fechado." },
    { category: "Equipamentos", prohibited: true, title: "DESVIO DE MATERIAIS, EXCESSO DE EQUIPAMENTOS E CORRUPÇÃO", desc: "Infrações gravíssimas sujeitas a prisão administrativa no servidor e exoneração." },
    { category: "Fardamento", prohibited: true, title: "PROIBIDO ALTERAR OU MISTURAR FARDAMENTO", desc: "Consulte obrigatoriamente FARDAMENTO M e FARDAMENTO F no Discord. O padrão vale para todos os cargos." },
    { category: "Discord", prohibited: false, title: "CANAIS OBRIGATÓRIOS DO DISCORD", desc: "REGULAMENTO INTERNO, APREENSÕES E PRISÕES, AUSÊNCIA, REMOVER AUSÊNCIA, MATERIAL DE ESTUDO, SOLICITAR CORREÇÃO, REQUISITOS PROMOÇÃO, SOLICITAR CURSO, ANÚNCIO CURSO, VALORES CURSOS, REGISTRO PARA PAGAMENTO, SOLICITAR PROMOÇÃO." },
    { category: "Conduta", prohibited: true, title: "PROIBIDO FORJAR REGISTROS, ABUSAR DE AUTORIDADE OU EXPLORAR BUGS", desc: "É proibido abuso de autoridade, corrupção, favorecimento, vazamento de informações restritas, Anti-RP e metagaming." },
    { category: "Promoções", prohibited: false, title: "PROMOÇÃO POR MÉRITO E ANÁLISE DO COMANDO", desc: "Não existe promoção automática por tempo ou prisões. Requer cumprimento integral de requisitos, cursos e aprovação de oficial." }
  ]
};
