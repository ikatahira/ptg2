// Prática de cada aula. O número é o da aula.
// Tipos de atividade: ordenar, classificar, completar, calcular e escolher.
// Em "completar", a resposta de cada lacuna fica entre colchetes.
const PRATICAS = {
  4: {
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
            opcoes: ["Não, porque o texto é seu", "Sim, porque a ideia continua sendo do autor", "Só se usar mais de três linhas"],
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
            opcoes: ["Corrigir o registro no Zotero e atualizar o documento", "Corrigir só no texto final", "Deixar assim, porque o programa segue a ABNT"],
            certa: "Corrigir o registro no Zotero e atualizar o documento",
            porque: "Se você corrigir só no texto, o erro volta na próxima atualização das citações."
          }
        ]
      }
    ]
  }
};
