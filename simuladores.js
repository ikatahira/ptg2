// Simuladores das aulas desta disciplina. Os dados são inventados para estudo, e nada é enviado.
(function () {
  const { el, desafios, opcoes, dados, fixo, regua, tela, inteiro, montar } = Simulador;

  montar({
    busca: function (raiz) {
      // Títulos inventados. "util" indica os que respondem à pergunta de pesquisa.
      const base = [
        ["Intrusion detection with machine learning in network traffic", true],
        ["Deep learning for intrusion detection using network flow records", true],
        ["Anomaly detection in network traffic with machine learning", true],
        ["Lightweight machine learning for anomaly detection in campus network flow", true],
        ["Deep learning and anomaly detection in encrypted network traffic", true],
        ["Comparing machine learning models for intrusion detection on network flow data", true],
        ["Intrusion detection in school network traffic: machine learning tested with a user survey", true],
        ["Deep learning intrusion detection for small company network traffic", true],
        ["A survey of machine learning for intrusion detection in network traffic", false],
        ["Anomaly detection in network traffic with deep learning: a survey", false],
        ["Anomaly detection in medical images with deep learning", false],
        ["Machine learning for anomaly detection in bank transactions", false],
        ["Deep learning for anomaly detection in factory sensors", false],
        ["Intrusion detection with fixed rules in network traffic", false],
        ["Physical intrusion detection with door sensors", false],
        ["Machine learning to predict school dropout", false],
        ["Deep learning for speech recognition in Portuguese", false],
        ["Machine learning to compress network traffic", false],
        ["Network flow optimization in road planning", false],
        ["Measuring network traffic in rural schools", false],
        ["A survey of password habits among students", false],
        ["Firewall configuration errors in small companies", false]
      ];
      const uteis = base.filter(function (b) { return b[1]; }).length;
      const temas = [
        ["O que detectar", ["intrusion detection", "anomaly detection"]],
        ["Com qual técnica", ["machine learning", "deep learning"]],
        ["Em que dados", ["network traffic", "network flow"]]
      ];
      const marcados = new Set(["machine learning"]);
      let operador = "AND";
      const metas = desafios([
        "Encontre os " + uteis + " artigos úteis.",
        "Encontre os " + uteis + " com no máximo 2 resultados fora do tema.",
        "Troque AND por OR com os três temas marcados e veja o que acontece.",
        "Use NOT para retirar as revisões (survey) e descubra o que se perde."
      ], "Muito bem. O OR junta sinônimos, o AND cruza os temas e o NOT corta. Neste caso, o NOT levou junto um artigo útil que só citava a palavra survey. Por isso você registra a expressão e confere o que ficou de fora.");
      const expressao = el("code", "sim-expressao");
      const nums = dados(["Resultados", "Artigos úteis", "Fora do tema"]);
      const lista = el("ul", "sim-acessos");

      function atualizar() {
        const grupos = temas.map(function (t) { return t[1].filter(function (x) { return marcados.has(x); }); }).filter(function (g) { return g.length; });
        const nao = marcados.has("survey");
        const achados = !grupos.length ? [] : base.filter(function (b) {
          const t = b[0].toLowerCase();
          const tem = function (g) { return g.some(function (x) { return t.includes(x); }); };
          return (operador === "AND" ? grupos.every(tem) : grupos.some(tem)) && !(nao && t.includes("survey"));
        });
        const bons = achados.filter(function (b) { return b[1]; }).length;
        const ruido = achados.length - bons;
        let texto = grupos.map(function (g) { return "(" + g.map(function (x) { return "\"" + x + "\""; }).join(" OR ") + ")"; }).join(" " + operador + " ");
        if (nao && texto) texto = (operador === "OR" && grupos.length > 1 ? "(" + texto + ")" : texto) + " NOT \"survey\"";
        expressao.textContent = texto || "Marque pelo menos um termo.";
        nums.mostrar([achados.length, bons + " de " + uteis, ruido]);
        lista.replaceChildren();
        achados.forEach(function (b) {
          const li = el("li", b[1] ? "sim-certo" : "sim-fora");
          li.append(el("strong", "", b[0]), el("span", "", b[1] ? "Útil" : "Fora do tema"));
          li.firstChild.lang = "en";
          lista.append(li);
        });
        if (bons === uteis) metas.cumprir(0);
        if (bons === uteis && ruido <= 2) metas.cumprir(1);
        if (operador === "OR" && grupos.length === 3) metas.cumprir(2);
        if (nao && operador === "AND" && grupos.length === 3 && bons === uteis - 1) metas.cumprir(3);
      }
      function marcar(v, sim) {
        if (sim) marcados.add(v);
        else marcados.delete(v);
        atualizar();
      }
      const painel = el("div", "sim-painel");
      temas.forEach(function (t) {
        painel.append(opcoes(t[0], t[1].map(function (x) { return { valor: x, texto: x }; }), Array.from(marcados), marcar, true));
      });
      painel.append(
        opcoes("Entre os temas", [{ valor: "AND", texto: "AND" }, { valor: "OR", texto: "OR" }], operador, function (v) { operador = v; atualizar(); }),
        opcoes("Retirar com NOT", [{ valor: "survey", texto: "survey" }], [], marcar, true)
      );
      raiz.append(
        el("p", "", "Pergunta de pesquisa: o aprendizado de máquina ajuda a detectar invasões pelo tráfego da rede? Marque os termos e veja o que a busca encontra em uma base fictícia de " + base.length + " artigos."),
        metas.caixa, fixo(nums.dl), painel, expressao, lista
      );
      atualizar();
    },

    amostra: function (raiz) {
      // População fictícia de 1.000 estudantes. Os 300 primeiros são de TI e caem menos em golpes.
      const populacao = Array.from({ length: 1000 }, function (_, i) { return i < 300 ? i < 51 : i < 619; });
      const REAL = 37;
      let tamanho = 10;
      let origem = "sorteio";
      let resultados = [];
      const metas = desafios([
        "Colete 20 amostras de 10 pessoas e veja quanto o resultado varia.",
        "Aumente a amostra até 20 resultados caberem em uma faixa de 15 pontos.",
        "Pergunte só aos alunos de TI, com pelo menos 200 pessoas, em 20 amostras."
      ], "Muito bem. Uma amostra maior varia menos, mas não corrige uma escolha ruim de quem responde. Se a pesquisa ouviu só um grupo, diga isso nas limitações.");
      const t = tela(raiz, 640, 190, "Gráfico: cada ponto é o resultado de uma amostra, em uma escala de 0% a 100%.");
      const nums = dados(["Amostras", "Menor", "Maior", "Faixa"]);
      const leitura = el("p", "sim-resumo");
      leitura.setAttribute("role", "status");

      function desenhar() {
        const c = t.c;
        const x = function (v) { return 30 + v * 5.8; };
        c.fillStyle = "#fff";
        c.fillRect(0, 0, 640, 190);
        c.strokeStyle = c.fillStyle = t.cor("--suave");
        c.lineWidth = 1;
        c.font = t.fonte(15);
        c.textAlign = "center";
        c.beginPath();
        c.moveTo(x(0), 160);
        c.lineTo(x(100), 160);
        c.stroke();
        for (let v = 0; v <= 100; v += 20) c.fillText(v + "%", x(v), 180);
        c.strokeStyle = c.fillStyle = "#b3261e";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x(REAL), 26);
        c.lineTo(x(REAL), 160);
        c.stroke();
        c.font = t.fonte(15, true);
        c.fillText("Valor real: " + REAL + "%", x(REAL), 21);
        // Resultados parecidos formam uma pilha, que se aperta para caber na tela.
        const casas = resultados.map(function (r) { return Math.round(r / 2); });
        const maiorPilha = Math.max.apply(null, casas.map(function (a) { return casas.filter(function (b) { return a === b; }).length; }));
        const passo = Math.min(11, 125 / maiorPilha);
        const pilha = {};
        c.fillStyle = t.cor("--destaque");
        casas.forEach(function (casa) {
          pilha[casa] = (pilha[casa] || 0) + 1;
          c.beginPath();
          c.arc(x(casa * 2), 160 - pilha[casa] * passo, 5, 0, 7);
          c.fill();
        });
      }
      function atualizar() {
        const n = resultados.length;
        const menor = Math.min.apply(null, resultados);
        const maior = Math.max.apply(null, resultados);
        const pontos = function (v) { return v.toLocaleString("pt-BR", { maximumFractionDigits: 1 }); };
        nums.mostrar(n ? [n, pontos(menor) + "%", pontos(maior) + "%", pontos(maior - menor) + " pontos"] : [0, "–", "–", "–"]);
        if (n) {
          const media = resultados.reduce(function (a, b) { return a + b; }) / n;
          leitura.textContent = "Última amostra: " + pontos(resultados[n - 1]) + "%. Média das amostras: " + pontos(media) + "%.";
        } else leitura.textContent = "Colete a primeira amostra.";
        desenhar();
        if (n >= 20) {
          if (origem === "sorteio" && tamanho === 10) metas.cumprir(0);
          if (origem === "sorteio" && maior - menor <= 15) metas.cumprir(1);
          if (origem === "ti" && tamanho >= 200) metas.cumprir(2);
        }
      }
      function coletar(vezes) {
        const base = origem === "ti" ? populacao.slice(0, 300) : populacao;
        for (let k = 0; k < vezes; k++) {
          const p = base.slice();
          let sim = 0;
          for (let i = 0; i < tamanho; i++) {
            const j = i + Math.floor(Math.random() * (p.length - i));
            const v = p[j];
            p[j] = p[i];
            if (v) sim++;
          }
          resultados.push(sim / tamanho * 100);
        }
        resultados = resultados.slice(-20);
        atualizar();
      }
      function limpar() {
        resultados = [];
        atualizar();
      }
      const acoes = el("div", "sim-acoes");
      [["Coletar uma amostra", 1, "botao"], ["Coletar 20 amostras", 20, "botao claro"]].forEach(function (a) {
        const b = el("button", a[2], a[0]);
        b.addEventListener("click", function () { coletar(a[1]); });
        acoes.append(b);
      });
      const painel = el("div", "sim-painel");
      painel.append(
        opcoes("Quem responde", [{ valor: "sorteio", texto: "Pessoas sorteadas entre todos" }, { valor: "ti", texto: "Só alunos de TI" }], origem, function (v) { origem = v; limpar(); }),
        regua("Pessoas por amostra", [10, 250, 10], tamanho, inteiro, function (v) { tamanho = v; limpar(); })
      );
      raiz.append(
        el("p", "", "Em uma faculdade fictícia com 1.000 estudantes, 37% já clicaram em um golpe por e-mail. Quem pesquisa não sabe disso e precisa estimar por amostra."),
        metas.caixa, painel, acoes, t.e, leitura, nums.dl,
        el("p", "sim-nota", "O gráfico guarda as últimas 20 amostras. Em uma pesquisa de verdade, você não vê a linha do valor real.")
      );
      atualizar();
    },

    grafico: function (raiz) {
      const valores = [["Ferramenta A", 90], ["Ferramenta B", 95]];
      let inicio = 70;
      const partes = new Set();
      const metas = desafios([
        "Corte o eixo até a barra B parecer pelo menos o dobro da A.",
        "Devolva a proporção certa às barras.",
        "Deixe o gráfico completo, com a proporção certa: título, valores, unidade e fonte."
      ], "Muito bem. Em barras, o comprimento representa o valor, e por isso o eixo começa em zero. Para mostrar uma diferença pequena, escreva os valores ou use uma tabela.");
      const t = tela(raiz, 640, 330, "Gráfico de barras com a taxa de detecção das ferramentas A, 90%, e B, 95%.");
      const nums = dados(["O que o olho vê", "O que os dados dizem"]);

      function atualizar() {
        const c = t.c;
        const razao = (valores[1][1] - inicio) / (valores[0][1] - inicio);
        const y = function (v) { return 270 - (v - inicio) / (100 - inicio) * 210; };
        const unidade = partes.has("unidade") ? "%" : "";
        c.fillStyle = "#fff";
        c.fillRect(0, 0, 640, 330);
        c.textAlign = "center";
        c.fillStyle = t.cor("--texto");
        c.font = t.fonte(18, true);
        if (partes.has("titulo")) c.fillText("Detecção de e-mails falsos", 320, 28);
        c.font = t.fonte(15);
        c.strokeStyle = t.cor("--linha");
        for (let i = 0; i <= 4; i++) {
          const v = inicio + (100 - inicio) * i / 4;
          c.beginPath();
          c.moveTo(80, y(v));
          c.lineTo(600, y(v));
          c.stroke();
          c.textAlign = "right";
          c.fillText(v.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + unidade, 70, y(v) + 5);
        }
        c.textAlign = "center";
        valores.forEach(function (d, i) {
          const x = 170 + i * 220;
          c.fillStyle = t.cor("--destaque");
          c.fillRect(x, y(d[1]), 120, 270 - y(d[1]));
          c.fillStyle = t.cor("--texto");
          c.fillText(d[0], x + 60, 292);
          if (partes.has("valores")) {
            c.font = t.fonte(16, true);
            c.fillStyle = "#fff";
            c.fillText(d[1] + unidade, x + 60, y(d[1]) + 26);
            c.fillStyle = t.cor("--texto");
            c.font = t.fonte(15);
          }
        });
        if (partes.has("fonte")) c.fillText("Fonte: dados fictícios da pesquisa (2027).", 320, 320);
        nums.mostrar(["A barra B tem " + razao.toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + " vezes a altura da A", "B detecta 5 pontos a mais que A"]);
        if (razao >= 2) metas.cumprir(0);
        if (inicio === 0) {
          metas.cumprir(1);
          if (partes.size === 4) metas.cumprir(2);
        }
      }
      const painel = el("div", "sim-painel");
      painel.append(
        regua("O eixo começa em", [0, 88, 1], inicio, inteiro, function (v) { inicio = v; atualizar(); }),
        opcoes("Mostrar no gráfico", [{ valor: "titulo", texto: "Título" }, { valor: "valores", texto: "Valores" }, { valor: "unidade", texto: "Unidade" }, { valor: "fonte", texto: "Fonte" }], [], function (v, sim) {
          if (sim) partes.add(v);
          else partes.delete(v);
          atualizar();
        }, true)
      );
      raiz.append(
        el("p", "", "Os dados não mudam: a ferramenta A detecta 90% dos e-mails falsos, e a B detecta 95%. Mude o desenho e veja como a impressão muda."),
        metas.caixa, t.e, nums.dl, painel
      );
      atualizar();
    }
  });
})();
