// Prática de cada aula. O número é o da aula.
// Tipos de atividade: ordenar, classificar, completar, calcular e escolher.
// Em "completar", a resposta de cada lacuna fica entre colchetes.
const PRATICAS = {
  1: {
    atividades: [
      {
        id: "objetivos",
        tipo: "classificar",
        titulo: "Geral, específico ou fora do lugar?",
        enunciado: "O trabalho de exemplo avalia a segurança de senhas em uma escola. Classifique cada frase.",
        grupos: [
          { nome: "Objetivo geral", itens: ["Avaliar a segurança das senhas usadas na escola"] },
          {
            nome: "Objetivo específico",
            itens: ["Levantar as regras de senha atuais", "Medir a força das senhas em ambiente de teste"]
          },
          { nome: "Não é objetivo", itens: ["Senhas fracas facilitam invasões", "Aplicar um questionário com 20 perguntas"] }
        ],
        explicacao: "O objetivo começa com um verbo e diz o que o trabalho vai alcançar. Uma justificativa explica por que ele importa, e um procedimento explica como será feito."
      },
      {
        id: "prioridade",
        tipo: "classificar",
        titulo: "Priorize os apontamentos da banca",
        enunciado: "Leve cada apontamento para a prioridade certa.",
        grupos: [
          {
            nome: "Essencial",
            dica: "Compromete o trabalho",
            itens: ["O método não responde ao problema", "Faltou autorização para o teste de segurança"]
          },
          { nome: "Importante", dica: "Melhora a qualidade", itens: ["Atualizar três referências antigas"] },
          { nome: "Opcional", dica: "Ajuste pequeno", itens: ["Trocar a cor do gráfico"] }
        ],
        explicacao: "Comece pelo que afeta a coerência e a ética do trabalho."
      },
      {
        id: "escopo",
        tipo: "escolher",
        titulo: "Delimite o escopo",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual problema cabe em um semestre?",
            opcoes: [
              "Como acabar com os crimes digitais?",
              "Quais falhas aparecem na rede Wi-Fi do laboratório?",
              "Quais são as ameaças a todas as empresas do Brasil?"
            ],
            certa: "Quais falhas aparecem na rede Wi-Fi do laboratório?",
            porque: "Ele tem lugar, objeto e tamanho definidos."
          },
          {
            texto: "A banca pediu algo com que você não concorda. O que fazer?",
            opcoes: [
              "Conversar com o orientador e registrar a resposta com justificativa",
              "Ignorar o pedido",
              "Fazer a mudança sem comentar, para não atrasar a próxima entrega"
            ],
            certa: "Conversar com o orientador e registrar a resposta com justificativa",
            porque: "Todo apontamento recebe uma resposta, mesmo quando a sugestão não é aceita."
          }
        ]
      }
    ]
  },
  2: {
    atividades: [
      {
        id: "quadro",
        tipo: "classificar",
        titulo: "Organize o quadro kanban",
        enunciado: "Leve cada tarefa para a coluna certa.",
        grupos: [
          { nome: "A fazer", itens: ["Escrever a conclusão, que ainda não começou"] },
          { nome: "Fazendo", itens: ["Rodar os testes de hoje"] },
          { nome: "Em revisão", itens: ["Introdução enviada ao orientador"] },
          { nome: "Feito", itens: ["Revisão da literatura aprovada"] }
        ],
        explicacao: "Limite a duas as tarefas em andamento. Terminar vale mais do que começar."
      },
      {
        id: "marcos",
        tipo: "ordenar",
        titulo: "Ordene o semestre",
        enunciado: "Coloque os marcos na ordem.",
        itens: [
          "Plano e cronograma",
          "Versão parcial do artigo (E1)",
          "Artigo completo (E2)",
          "Slides, roteiro e ensaio (E3)",
          "Sessão de apresentações"
        ],
        explicacao: "Monte o cronograma de trás para frente, a partir das datas de entrega."
      },
      {
        id: "riscos",
        tipo: "escolher",
        titulo: "Prepare-se para os riscos",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual tarefa tem o melhor tamanho para o quadro?",
            opcoes: ["Fazer toda a parte prática e escrever os resultados", "Pensar no trabalho", "Escrever a descrição do ambiente de teste"],
            certa: "Escrever a descrição do ambiente de teste",
            porque: "Ela cabe em uma ou duas semanas e tem um fim claro."
          },
          {
            texto: "Seu experimento depende de um equipamento emprestado. Qual é a melhor resposta ao risco?",
            opcoes: [
              "Definir agora um plano alternativo e uma data-limite",
              "Manter o plano e avisar a banca se o equipamento não chegar",
              "Deixar o experimento para a última semana"
            ],
            certa: "Definir agora um plano alternativo e uma data-limite",
            porque: "O plano alternativo só ajuda se for decidido antes do problema."
          },
          {
            texto: "Como evitar perder o texto?",
            opcoes: [
              "Salvar sempre no mesmo arquivo do computador de casa",
              "Guardar cópia em outro lugar e controlar as versões",
              "Mandar para si mesmo uma vez por semestre"
            ],
            certa: "Guardar cópia em outro lugar e controlar as versões",
            porque: "Um serviço com histórico de versões resolve as duas coisas."
          }
        ]
      }
    ]
  },
  3: {
    video: {
      youtube: "aWbYDyaxU0A",
      titulo: "Aspas e asterisco na busca de artigos",
      duracao: "1 min 26 s",
      credito: "Sua Pesquisa Científica",
      observe: "quando vale usar as aspas e quando vale usar o asterisco?"
    },
    atividades: [
      {
        id: "busca",
        tipo: "completar",
        titulo: "Monte a expressão de busca",
        enunciado: "Sobra uma peça.",
        frases: [
          "Para juntar sinônimos: \"intrusion detection\" [OR] \"anomaly detection\"",
          "Para exigir os dois temas: \"machine learning\" [AND] \"network traffic\"",
          "Para retirar um tipo de texto: [NOT] \"survey\"",
          "Para buscar a frase exata, use [aspas]."
        ],
        extras: ["vírgulas"],
        explicacao: "Use parênteses para agrupar os sinônimos antes de combinar os temas."
      },
      {
        id: "fontes",
        tipo: "classificar",
        titulo: "Posso usar como base?",
        enunciado: "Classifique cada fonte pelo papel no trabalho.",
        grupos: [
          { nome: "Base do trabalho", itens: ["Artigo revisado por pares na SBC", "Artigo de revista indexada na SciELO"] },
          { nome: "Apoio, com cuidado", itens: ["Documentação oficial da ferramenta", "Relatório de uma empresa de segurança"] },
          { nome: "Evitar", itens: ["Texto sem autor em um blog", "Resposta de IA sem fonte"] }
        ],
        explicacao: "Verifique autoria, revisão por pares, atualidade e método. Relatórios de empresas são úteis, mas podem ter interesse comercial."
      },
      {
        id: "selecao",
        tipo: "ordenar",
        titulo: "Faça a seleção dos textos",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Escrever a pergunta de pesquisa",
          "Listar palavras-chave e sinônimos",
          "Definir critérios de inclusão e exclusão",
          "Buscar nas bases e registrar os resultados",
          "Ler títulos e resumos",
          "Ler os textos escolhidos por inteiro"
        ],
        explicacao: "Os critérios vêm antes da seleção para você não escolher só o que confirma a sua ideia."
      },
      {
        id: "leitura",
        tipo: "escolher",
        titulo: "Leia criticamente",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "A busca trouxe 12 mil resultados. O que fazer?",
            opcoes: ["Ler os dez primeiros, que são sempre os mais relevantes", "Trocar AND por OR", "Acrescentar termos com AND e limitar o período"],
            certa: "Acrescentar termos com AND e limitar o período",
            porque: "O OR aumenta os resultados. O AND diminui."
          },
          {
            texto: "O que marca uma revisão sistemática?",
            opcoes: ["Um método declarado, que outra pessoa consegue repetir", "Um número alto de autores citados em cada parágrafo", "Usar só livros"],
            certa: "Um método declarado, que outra pessoa consegue repetir",
            porque: "Por isso você registra bases, datas, expressões e critérios."
          }
        ]
      }
    ]
  },
  4: {
    video: {
      youtube: "F0BQ6rntn_Y",
      titulo: "Como fazer citações pela NBR 10520",
      duracao: "2 min 18 s",
      credito: "Sistema de Bibliotecas da Unipampa",
      observe: "o que muda entre copiar um trecho e escrever a ideia com as suas palavras?"
    },
    atividades: [
      {
        id: "tipos",
        tipo: "classificar",
        titulo: "Que tipo de citação é esta?",
        enunciado: "Leve cada trecho para o tipo certo. Os autores são fictícios.",
        grupos: [
          { nome: "Direta", dica: "Copia as palavras do autor", itens: ["Para Souza (2022, p. 14), “a amostra define o alcance da conclusão”.", "“O dado sem contexto engana” (Lima, 2021, p. 30)."] },
          { nome: "Indireta", dica: "Usa as suas palavras", itens: ["Souza (2022) defende que a conclusão depende da amostra.", "Dados precisam de contexto para serem interpretados (Lima, 2021)."] },
          { nome: "Citação de citação", dica: "Cita um texto que você não leu no original", itens: ["Prado (1998 apud Lima, 2021) já alertava para esse erro."] }
        ],
        explicacao: "Na citação indireta a fonte continua obrigatória. Use a citação de citação só quando não for possível ler o original."
      },
      {
        id: "referencia",
        tipo: "ordenar",
        titulo: "Monte a referência de um artigo",
        enunciado: "Coloque os elementos na ordem. O artigo é fictício.",
        itens: ["SOUZA, Ana.", "Amostragem em pesquisas de computação.", "Revista Exemplo de Tecnologia,", "São Paulo,", "v. 12, n. 3,", "p. 14-29,", "set. 2022.", "DOI: https://doi.org/10.xxxx/xxxxx."],
        explicacao: "Autor, título do artigo, revista, local, volume e número, páginas, data e DOI. O destaque em negrito vai no nome da revista, e não no título do artigo."
      },
      {
        id: "regras",
        tipo: "completar",
        titulo: "Complete as regras de citação",
        enunciado: "Siga a NBR 10520:2023. Sobram três peças.",
        frases: [
          "Entre parênteses, o sobrenome do autor leva só a inicial maiúscula: ([Silva], 2023).",
          "A citação direta com mais de [três linhas] vai em parágrafo separado, com recuo, letra menor e sem [aspas].",
          "Na citação direta de uma fonte paginada, informe também a [página]."
        ],
        extras: ["SILVA", "cinco linhas", "editora"],
        explicacao: "A edição de 2023 deixou de usar o sobrenome todo em maiúsculas na chamada. Na lista de referências, ele continua em maiúsculas."
      },
      {
        id: "decisoes",
        tipo: "escolher",
        titulo: "Decida como resolver",
        enunciado: "Escolha a melhor saída para cada caso.",
        perguntas: [
          {
            texto: "Você reescreveu a ideia de um autor com as suas palavras. Precisa citar?",
            opcoes: ["Não, porque só a cópia literal precisa de fonte", "Sim, porque a ideia continua sendo do autor", "Só se usar mais de três linhas"],
            certa: "Sim, porque a ideia continua sendo do autor",
            porque: "Paráfrase sem fonte também é plágio."
          },
          {
            texto: "Um artigo de 2024 tem cinco autores, e Dias é o primeiro sobrenome. Qual destas chamadas segue a norma?",
            opcoes: ["(Dias, 2024)", "(DIAS e outros, 2024)", "(Dias et al., 2024)"],
            certa: "(Dias et al., 2024)",
            porque: "Com quatro ou mais autores, você pode citar o primeiro seguido de et al. Mantenha o mesmo critério em todo o trabalho."
          },
          {
            texto: "O Zotero gerou uma referência com o ano errado. O que fazer?",
            opcoes: ["Corrigir o registro no Zotero e atualizar o documento", "Corrigir só no texto final, porque o Zotero não permite editar", "Deixar assim, porque o programa segue a ABNT"],
            certa: "Corrigir o registro no Zotero e atualizar o documento",
            porque: "Se você corrigir só no texto, o erro volta na próxima atualização das citações."
          }
        ]
      }
    ]
  },
  5: {
    video: {
      youtube: "5fvAWxsxNSo",
      titulo: "Tipos comuns de plágio acadêmico",
      duracao: "1 min 44 s",
      credito: "Biblioteca do Conjunto das Químicas",
      observe: "por que reaproveitar um trabalho seu sem avisar também é um problema?"
    },
    atividades: [
      {
        id: "conduta",
        tipo: "classificar",
        titulo: "Pode ou não pode?",
        enunciado: "Classifique cada situação.",
        grupos: [
          {
            nome: "Aceitável",
            itens: ["Pedir à IA sugestões de clareza e revisar tudo", "Declarar qual ferramenta foi usada e para quê"]
          },
          {
            nome: "Má conduta",
            itens: [
              "Inventar respostas de um questionário",
              "Citar um artigo que a IA inventou",
              "Entregar de novo um trabalho seu sem avisar"
            ]
          }
        ],
        explicacao: "Inventar dados é fabricação. Reapresentar o próprio texto como novo é autoplágio."
      },
      {
        id: "checar",
        tipo: "ordenar",
        titulo: "Confira uma referência suspeita",
        enunciado: "A IA sugeriu um artigo. Coloque a checagem na ordem.",
        itens: [
          "Procurar o DOI ou o título",
          "Abrir a página da revista",
          "Conferir autores, ano e páginas",
          "Ler o trecho que será citado",
          "Incluir a citação no texto"
        ],
        explicacao: "Uma referência pode existir e, mesmo assim, não dizer o que a IA afirmou."
      },
      {
        id: "declaracao",
        tipo: "completar",
        titulo: "Complete a declaração",
        enunciado: "Sobram duas peças.",
        frases: [
          "A declaração informa a [ferramenta] usada, a [finalidade] e as seções do texto.",
          "Quem assume a responsabilidade pelo conteúdo é o [autor].",
          "Dados [pessoais] ou sigilosos não devem ser enviados para ferramentas de IA."
        ],
        extras: ["programador", "públicos"],
        explicacao: "A IA não pode ser autora, porque não responde pelo que escreve."
      },
      {
        id: "dilemas",
        tipo: "escolher",
        titulo: "Resolva o dilema",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Um colega mudou dois pontos do gráfico “para ficar mais bonito”. O que é isso?",
            opcoes: ["Ajuste visual aceitável", "Falsificação de dados", "Plágio"],
            certa: "Falsificação de dados",
            porque: "Alterar resultado é má conduta, mesmo que a mudança seja pequena."
          },
          {
            texto: "Você quer analisar com IA entrevistas que têm nomes. O que fazer antes?",
            opcoes: [
              "Enviar tudo e apagar depois",
              "Escrever no pedido que a ferramenta não pode guardar nem divulgar as entrevistas",
              "Retirar os dados que identificam as pessoas e conferir o que foi consentido"
            ],
            certa: "Retirar os dados que identificam as pessoas e conferir o que foi consentido",
            porque: "Depois do envio, você não controla mais o dado."
          }
        ]
      }
    ]
  },
  6: {
    video: {
      youtube: "boD6XFIBy5s",
      titulo: "Pesquisa quantitativa e qualitativa",
      duracao: "1 min 59 s",
      credito: "Manual do Marketing",
      observe: "qual das duas abordagens responde melhor à pergunta do seu trabalho?"
    },
    atividades: [
      {
        id: "dados",
        tipo: "classificar",
        titulo: "Quantitativo ou qualitativo?",
        enunciado: "Classifique cada dado.",
        grupos: [
          {
            nome: "Quantitativo",
            dica: "Números e contagens",
            itens: ["Tempo de resposta em milissegundos", "Número de tentativas bloqueadas"]
          },
          {
            nome: "Qualitativo",
            dica: "Palavras e significados",
            itens: ["Trecho de uma entrevista", "Descrição do que o usuário achou difícil"]
          }
        ],
        explicacao: "Um trabalho pode usar os dois, desde que cada um responda a um objetivo."
      },
      {
        id: "lgpd",
        tipo: "completar",
        titulo: "Complete os princípios da LGPD",
        enunciado: "Sobram duas peças.",
        frases: [
          "Coletar só o necessário é o princípio da [necessidade], também chamado de minimização.",
          "Dizer para que o dado será usado é informar a [finalidade].",
          "Quando não é mais possível identificar a pessoa, o dado foi [anonimizado]."
        ],
        extras: ["criptografado", "publicado"],
        explicacao: "Trocar o nome por um código não basta se alguém ainda consegue ligar o código à pessoa."
      },
      {
        id: "coleta",
        tipo: "ordenar",
        titulo: "Planeje a coleta",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Ligar cada pergunta a um objetivo",
          "Verificar a necessidade de comitê de ética",
          "Fazer um teste piloto",
          "Corrigir o instrumento",
          "Coletar os dados",
          "Anonimizar e organizar os arquivos"
        ],
        explicacao: "O comitê de ética vem antes de qualquer contato com os participantes."
      },
      {
        id: "etica",
        tipo: "escolher",
        titulo: "Decida antes de coletar",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Você quer testar a segurança do site de uma empresa. O que é obrigatório?",
            opcoes: ["Autorização por escrito, com o que pode ser testado", "Avisar depois do teste", "Usar só ferramentas gratuitas e não alterar nenhum dado"],
            certa: "Autorização por escrito, com o que pode ser testado",
            porque: "Sem autorização, o teste pode ser crime, mesmo com boa intenção."
          },
          {
            texto: "O que vai no dicionário de dados?",
            opcoes: [
              "O significado das palavras difíceis do texto",
              "Nome, tipo, unidade e significado de cada campo",
              "As senhas do banco"
            ],
            certa: "Nome, tipo, unidade e significado de cada campo",
            porque: "Com ele, outra pessoa entende e repete a sua análise."
          }
        ]
      }
    ]
  },
  8: {
    atividades: [
      {
        id: "tipos",
        tipo: "classificar",
        titulo: "Classifique a pesquisa",
        enunciado: "Leve cada descrição para o procedimento certo.",
        grupos: [
          { nome: "Bibliográfica", itens: ["Analisa o que já foi publicado"] },
          { nome: "Experimental", itens: ["Muda uma variável e mede o efeito"] },
          { nome: "Estudo de caso", itens: ["Investiga a fundo uma única empresa"] },
          { nome: "Desenvolvimento de solução", itens: ["Constrói e avalia uma ferramenta"] }
        ],
        explicacao: "A classificação precisa ser explicada em função do seu problema, e não só nomeada."
      },
      {
        id: "secao",
        tipo: "ordenar",
        titulo: "Escreva a metodologia",
        enunciado: "Coloque as partes em uma ordem que o leitor consiga repetir.",
        itens: [
          "Tipo de pesquisa",
          "Ambiente, ferramentas e versões",
          "Etapas do procedimento",
          "Critérios de análise dos resultados"
        ],
        explicacao: "Teste a seção: um colega consegue repetir tudo só com o texto?"
      },
      {
        id: "detalhes",
        tipo: "escolher",
        titulo: "Descreva com precisão",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual frase permite repetir o teste?",
            opcoes: [
              "O teste usou um programa de varredura",
              "O teste usou o Nmap 7.95 em uma VM com 4 GB de memória",
              "O teste usou um programa de varredura atualizado em um computador rápido"
            ],
            certa: "O teste usou o Nmap 7.95 em uma VM com 4 GB de memória",
            porque: "Nome, versão e ambiente mudam o resultado."
          },
          {
            texto: "Qual frase está no tempo e na voz adequados?",
            opcoes: ["Foram realizadas dez medições", "Vou realizar dez medições", "A gente fez umas dez medições"],
            certa: "Foram realizadas dez medições",
            porque: "No artigo pronto, o método já aconteceu, por isso o verbo fica no passado."
          },
          {
            texto: "O teste muda só o tamanho da senha e mede o tempo para quebrá-la. Qual é a variável medida?",
            opcoes: ["O tamanho da senha", "O tempo para quebrar a senha", "O número de senhas criadas para o teste"],
            certa: "O tempo para quebrar a senha",
            porque: "O tamanho é o que você muda. O resto precisa ficar igual."
          }
        ]
      }
    ]
  },
  9: {
    atividades: [
      {
        id: "graficos",
        tipo: "classificar",
        titulo: "Escolha a visualização",
        enunciado: "Leve cada informação para a forma mais adequada.",
        grupos: [
          { nome: "Barras", itens: ["Comparar o total de ataques por tipo"] },
          { nome: "Linhas", itens: ["Mostrar a evolução mês a mês"] },
          { nome: "Dispersão", itens: ["Ver a relação entre dois números"] },
          { nome: "Tabela", itens: ["Informar valores exatos"] }
        ],
        explicacao: "Pergunte o que o leitor precisa enxergar: comparação, mudança no tempo, relação ou valor exato."
      },
      {
        id: "estatistica",
        tipo: "calcular",
        titulo: "Calcule e compare",
        enunciado: "Cinco medições de tempo de resposta, em milissegundos.",
        dados: [["Medições", "10, 12, 13, 15 e 50"]],
        campos: [
          { rotulo: "Média", resposta: 20, depois: "ms" },
          { rotulo: "Mediana", resposta: 13, depois: "ms" }
        ],
        explicacao: "O valor 50 puxou a média para cima. Quando há um valor muito diferente, mostre também a mediana e comente o motivo."
      },
      {
        id: "leitura",
        tipo: "escolher",
        titulo: "Evite distorções",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Um gráfico de barras começa em 90, e não em zero. Qual é o problema?",
            opcoes: ["Diferenças pequenas parecem enormes", "O gráfico fica sem cor", "As barras deixam de mostrar o valor total"],
            certa: "Diferenças pequenas parecem enormes",
            porque: "Em barras, o comprimento representa o valor. Por isso o eixo começa em zero."
          },
          {
            texto: "Como tornar o gráfico legível para quem tem daltonismo?",
            opcoes: ["Usar verde e vermelho", "Usar também rótulos, traços ou formas diferentes", "Usar tons mais fortes de verde e de vermelho nas linhas"],
            certa: "Usar também rótulos, traços ou formas diferentes",
            porque: "A informação não pode depender só da cor."
          },
          {
            texto: "O que fazer com um resultado que não responde a nenhum objetivo?",
            opcoes: [
              "Deixar fora do texto ou levar para um apêndice",
              "Colocar no começo",
              "Criar um objetivo só para ele, sem avisar"
            ],
            certa: "Deixar fora do texto ou levar para um apêndice",
            porque: "Cada resultado apresentado precisa ter uma função."
          }
        ]
      }
    ]
  },
  10: {
    atividades: [
      {
        id: "separar",
        tipo: "classificar",
        titulo: "Descrever ou discutir?",
        enunciado: "Leve cada frase para a seção certa.",
        grupos: [
          {
            nome: "Resultados",
            dica: "O que foi observado",
            itens: ["A taxa de detecção foi de 92%", "O filtro bloqueou 40 mensagens"]
          },
          {
            nome: "Discussão",
            dica: "O que isso significa",
            itens: [
              "A taxa supera a de estudos anteriores, talvez pela base menor",
              "O resultado sugere que o filtro ajuda pequenas empresas"
            ]
          },
          { nome: "Limitações", dica: "O que enfraquece a conclusão", itens: ["O teste usou só um tipo de rede"] }
        ],
        explicacao: "A discussão explica, compara e responde ao problema. Ela não repete os números."
      },
      {
        id: "cuidado",
        tipo: "completar",
        titulo: "Escreva com cuidado",
        enunciado: "Sobram duas peças.",
        frases: [
          "Duas coisas que mudam juntas mostram [correlação], e não necessariamente causa.",
          "Um teste com dez pessoas não permite [generalizar] para todo o país.",
          "Para afirmar menos do que se sabe com certeza, use verbos como [sugere]."
        ],
        extras: ["comprova", "ignorar"],
        explicacao: "Reconhecer limites aumenta a confiança no trabalho."
      },
      {
        id: "comparar",
        tipo: "escolher",
        titulo: "Compare com a literatura",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Seu resultado foi diferente do de três artigos. O que fazer?",
            opcoes: ["Esconder a diferença", "Retirar os três artigos para o texto ficar coerente", "Mostrar a diferença e discutir possíveis explicações"],
            certa: "Mostrar a diferença e discutir possíveis explicações",
            porque: "A divergência pode vir da amostra, do ambiente ou da versão da ferramenta."
          },
          {
            texto: "Qual frase apresenta bem uma limitação?",
            opcoes: [
              "O trabalho tem falhas, como qualquer pesquisa feita em pouco tempo por uma pessoa",
              "O teste durou uma semana, o que não permite avaliar o uso prolongado",
              "Faltou tempo"
            ],
            certa: "O teste durou uma semana, o que não permite avaliar o uso prolongado",
            porque: "Ela diz qual é o limite e o efeito dele sobre a conclusão."
          }
        ]
      }
    ]
  },
  11: {
    video: {
      youtube: "FgsHTph5YYs",
      titulo: "O resumo de um artigo científico",
      duracao: "2 min 36 s",
      credito: "Trilhas na Pós-Graduação",
      observe: "que partes do resumo aparecem marcadas em cores diferentes?"
    },
    atividades: [
      {
        id: "resumo",
        tipo: "ordenar",
        titulo: "Monte o resumo",
        enunciado: "Coloque as frases na ordem de um resumo. O estudo é fictício.",
        itens: [
          "Senhas fracas ainda são comuns em escolas.",
          "Este trabalho avaliou as senhas de uma escola técnica.",
          "Foram testadas 200 senhas em ambiente controlado.",
          "Um terço foi descoberto em menos de uma hora.",
          "Os dados indicam a necessidade de regras mais claras."
        ],
        explicacao: "Contexto, objetivo, método, resultado e conclusão, em um só parágrafo."
      },
      {
        id: "conclusao",
        tipo: "classificar",
        titulo: "Cabe na conclusão?",
        enunciado: "Classifique cada frase.",
        grupos: [
          { nome: "Cabe", itens: ["Resposta ao problema de pesquisa", "Principal contribuição", "Sugestão de trabalho futuro"] },
          { nome: "Não cabe", itens: ["Gráfico com dados novos", "Citação longa de outro autor"] }
        ],
        explicacao: "A conclusão fecha o que já foi mostrado. Dado novo vai para os resultados."
      },
      {
        id: "conferir",
        tipo: "escolher",
        titulo: "Confira antes de entregar",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Há uma citação de Lima (2021) no texto, mas ela não está na lista. O que fazer?",
            opcoes: ["Incluir a referência completa na lista", "Apagar o sobrenome e deixar a frase", "Deixar assim"],
            certa: "Incluir a referência completa na lista",
            porque: "Tudo o que é citado precisa estar na lista, e a lista só tem o que foi citado."
          },
          {
            texto: "Qual título informa melhor?",
            opcoes: [
              "Um estudo sobre a importância da segurança da informação",
              "Avaliação da força de senhas em uma escola técnica",
              "Senhas: ontem, hoje e sempre"
            ],
            certa: "Avaliação da força de senhas em uma escola técnica",
            porque: "Ele diz o que foi feito, sobre o quê e onde."
          },
          {
            texto: "Como conferir a tradução de um termo técnico no abstract?",
            opcoes: ["Ver como artigos da área em inglês usam o termo", "Usar a primeira tradução que o dicionário comum mostrar", "Deixar em português"],
            certa: "Ver como artigos da área em inglês usam o termo",
            porque: "Tradutores automáticos erram justamente os termos da área."
          }
        ]
      }
    ]
  },
  12: {
    atividades: [
      {
        id: "camadas",
        tipo: "ordenar",
        titulo: "Revise em camadas",
        enunciado: "Coloque as camadas da maior para a menor.",
        itens: ["Estrutura do trabalho", "Argumento", "Parágrafo", "Frase", "Ortografia"],
        explicacao: "Corrigir vírgulas de um parágrafo que depois será cortado é tempo perdido."
      },
      {
        id: "similaridade",
        tipo: "classificar",
        titulo: "Leia o relatório de similaridade",
        enunciado: "Classifique cada trecho marcado.",
        grupos: [
          { nome: "Está correto", itens: ["Citação direta entre aspas, com fonte", "Nome completo de uma norma técnica"] },
          {
            nome: "Precisa mudar",
            itens: ["Parágrafo igual ao de um site, sem fonte", "Frase de outro autor com duas palavras trocadas"]
          }
        ],
        explicacao: "A porcentagem sozinha não prova plágio. É preciso ler cada trecho."
      },
      {
        id: "clareza",
        tipo: "escolher",
        titulo: "Escolha a frase mais clara",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual versão é mais direta?",
            opcoes: [
              "O teste encontrou três falhas.",
              "Foi possível, por meio da realização do teste, a identificação de três falhas.",
              "No que diz respeito às falhas, tem-se que são três."
            ],
            certa: "O teste encontrou três falhas.",
            porque: "O sujeito e o verbo aparecem logo no início."
          },
          {
            texto: "O link de uma fonte não abre mais. O que fazer?",
            opcoes: [
              "Manter o link e a data de acesso antiga, porque ele funcionava na época",
              "Apagar a citação e manter a ideia",
              "Procurar o DOI ou outra versão confiável e atualizar a referência"
            ],
            certa: "Procurar o DOI ou outra versão confiável e atualizar a referência",
            porque: "O leitor precisa conseguir chegar à fonte."
          }
        ]
      }
    ]
  },
  14: {
    atividades: [
      {
        id: "roteiro",
        tipo: "ordenar",
        titulo: "Monte o roteiro da apresentação",
        enunciado: "Coloque as partes na ordem.",
        itens: ["Problema", "Objetivo", "Método", "Resultados", "Contribuição", "Conclusão"],
        explicacao: "Dê mais tempo aos resultados, porque são a parte que só você pode contar."
      },
      {
        id: "slide",
        tipo: "classificar",
        titulo: "Slide ou artigo?",
        enunciado: "Leve cada item para o lugar certo.",
        grupos: [
          { nome: "No slide", itens: ["Uma ideia em poucas palavras", "Gráfico com o ponto principal em destaque"] },
          { nome: "No artigo", itens: ["Tabela com 40 linhas", "Parágrafo com a justificativa completa"] },
          { nome: "Na sua fala", itens: ["Explicação de por que o resultado importa"] }
        ],
        explicacao: "Quem lê um slide cheio para de ouvir você."
      },
      {
        id: "design",
        tipo: "escolher",
        titulo: "Decida o visual",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual combinação se lê melhor do fundo da sala?",
            opcoes: [
              "Texto claro sobre uma foto colorida, com letra média",
              "Texto escuro em fundo claro, com letra grande",
              "Letra pequena para caber tudo"
            ],
            certa: "Texto escuro em fundo claro, com letra grande",
            porque: "Se o texto não cabe com letra grande, há texto demais."
          },
          {
            texto: "Você tem dez minutos e fez quarenta slides. O que fazer?",
            opcoes: ["Falar mais rápido para mostrar todos os slides", "Cortar e ficar com as ideias principais", "Pular slides durante a fala"],
            certa: "Cortar e ficar com as ideias principais",
            porque: "Ensaie com cronômetro e deixe uma folga."
          }
        ]
      }
    ]
  },
  16: {
    video: {
      youtube: "blGWa3c3qRw",
      titulo: "Como elaborar um pitch",
      duracao: "1 min 39 s",
      credito: "Sebrae RS",
      observe: "o que muda quando a plateia é uma banca, e não um investidor?"
    },
    atividades: [
      {
        id: "pitch",
        tipo: "ordenar",
        titulo: "Monte o pitch",
        enunciado: "Coloque as falas na ordem. O projeto é fictício.",
        itens: [
          "Escolas perdem horas quando a rede cai.",
          "Criamos um painel que avisa a falha na hora.",
          "No teste, o aviso chegou em menos de um minuto.",
          "Agora qualquer escola pode usar o modelo."
        ],
        explicacao: "Problema, solução, resultado e contribuição."
      },
      {
        id: "voz",
        tipo: "classificar",
        titulo: "Ajuda ou atrapalha?",
        enunciado: "Classifique cada comportamento.",
        grupos: [
          {
            nome: "Ajuda",
            itens: ["Pausa curta depois de um dado importante", "Olhar para pessoas diferentes", "Beber água antes de começar"]
          },
          { nome: "Atrapalha", itens: ["Ler o slide em voz alta", "Repetir “né” a cada frase", "Falar de costas para a banca"] }
        ],
        explicacao: "Grave o ensaio. É mais fácil perceber os vícios assistindo do que falando."
      },
      {
        id: "banca",
        tipo: "escolher",
        titulo: "Responda à banca",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Perguntaram algo que você não estudou. Qual é a melhor resposta?",
            opcoes: [
              "Dizer que o trabalho não investigou isso e indicar como poderia ser estudado",
              "Inventar uma resposta",
              "Dar uma resposta provável, sem avisar que ela não foi testada no trabalho"
            ],
            certa: "Dizer que o trabalho não investigou isso e indicar como poderia ser estudado",
            porque: "A banca respeita quem conhece os limites do próprio trabalho."
          },
          {
            texto: "Você não entendeu a pergunta. O que fazer?",
            opcoes: ["Responder qualquer coisa", "Repetir com suas palavras e confirmar", "Responder sobre a parte que você domina melhor"],
            certa: "Repetir com suas palavras e confirmar",
            porque: "Isso também dá alguns segundos para organizar a resposta."
          }
        ]
      }
    ]
  }
};
