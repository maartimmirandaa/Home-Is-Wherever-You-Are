/* ===== HOME IS WHEREVER YOU ARE — Interações ===== */

// ---------- DADOS DOS DESTINOS ----------
const dadosDestinos = {
  wroclaw: {
    pergunta: "Que problema achas que a Joana encontrou em Wrocław?",
    opcoes: [
      { icone: "🏠", texto: "Saudades de casa", correta: false, feedback: "Não, não foram as saudades de casa que mais impactaram a Joana. Porém, se quiseres explorar esse problema, podes conhecer a história do Tomás, que foi para Helsinki!" },
      { icone: "🫂", texto: "Solidão", correta: false, feedback: "Não, não foi a solidão que mais impactou a Joana. Porém, se quiseres explorar esse problema, podes conhecer a história da Madalena, que foi para Siena!" },
      { icone: "🌍", texto: "Choque cultural", correta: true, feedback: "Isso mesmo, acertaste! Agora vais conhecer melhor a história da Joana." },
      { icone: "🗣️", texto: "Barreira linguística", correta: false, feedback: "Não, não foi a barreira linguística que mais impactou a Joana. Porém, se quiseres explorar esse problema, podes conhecer a história da Rita, que foi para Madrid!" },
      { icone: "❄️", texto: "Clima", correta: false, feedback: "Não, não foi o clima que mais impactou a Joana. Porém, se quiseres explorar esse problema, podes conhecer a história da Sofia, que foi para Budapeste!" }
    ],
    desenvolvimento: "O que mais abalou a Joana foi o choque cultural. A Joana menciona coisas pequenas, como “interagir com pessoas, como se comportam em transportes públicos”, entre outros. Sentiu isto sobretudo nas duas primeiras semanas e, no início, o sentimento até foi crescendo ao conhecer melhor a realidade da cidade. Mas à medida que se foi habituando, sentiu-se menos perdida.",
    oQueFez: "A Joana obrigou-se a sair da sua zona de conforto, por exemplo, pedir ajuda no supermercado, mesmo que se sentisse “estranha” a fazê-lo. Nas palavras dela: “não deixar que as emoções me controlassem, mas lidar com elas”.",
    conselho: "“Sair à noite, ir passear, ler um livro ao pé do rio, só não fiques em casa: é um tempo para viver ao máximo”."
  },
  siena: {
    pergunta: "Que problema achas que a Madalena encontrou em Siena?",
    opcoes: [
      { icone: "🏠", texto: "Saudade de casa", correta: false, feedback: "Não, não foram as saudades de casa que mais impactaram a Madalena. Porém, se quiseres explorar esse problema, podes conhecer a história do Tomás, que foi para Helsinki!" },
      { icone: "🫂", texto: "Solidão", correta: true, feedback: "Isso mesmo, acertaste! Agora vais conhecer melhor a história da Madalena." },
      { icone: "🌍", texto: "Choque cultural", correta: false, feedback: "Não, não foi o choque cultural que mais impactou a Madalena. Porém, se quiseres explorar esse problema, podes conhecer a história da Joana, que foi para Wrocław!" },
      { icone: "🗣️", texto: "Barreira linguística", correta: false, feedback: "Não, não foi a barreira linguística que mais impactou a Madalena. Porém, se quiseres explorar esse problema, podes conhecer a história da Rita, que foi para Madrid!" },
      { icone: "❄️", texto: "Clima", correta: false, feedback: "Não, não foi o clima que mais impactou a Madalena. Porém, se quiseres explorar esse problema, podes conhecer a história da Sofia, que foi para Budapeste!" }
    ],
    desenvolvimento: "A Madalena lidou maioritariamente com sentimentos como a solidão e a exclusão, principalmente no início: não ser convidada para convívios pelos amigos de Erasmus e não ter com quem falar à noite, algo que era “muito presente na minha vida cá em Lisboa”. Na primeira semana achou normal. Na segunda, ao continuar, ficou com medo que só piorasse. Mas não piorou, foi melhorando ao longo do tempo.",
    oQueFez: "Muitas “sessões de desabafo” com a mãe e ter ido com uma amiga que sentia o mesmo. E adotou uma mentalidade: “moderar as expectativas” e “não dizer que não a nada”.",
    conselho: "O Erasmus não tem de ser a melhor parte da tua vida, “vai ser outra muito boa parte da tua vida”."
  },
  vaasa: {
    pergunta: "Que problema achas que a Ana encontrou em Vaasa?",
    opcoes: [
      { icone: "🏠", texto: "Saudade de casa", correta: false, feedback: "Não, não foram as saudades de casa que mais impactaram a Ana. Porém, se quiseres explorar esse problema, podes conhecer a história do Tomás, que foi para Helsinki!" },
      { icone: "🫂", texto: "Solidão", correta: true, feedback: "Isso mesmo, acertaste! Agora vais conhecer melhor a história da Ana." },
      { icone: "🌍", texto: "Choque cultural", correta: false, feedback: "Não, não foi o choque cultural que mais impactou a Ana. Porém, se quiseres explorar esse problema, podes conhecer a história da Joana, que foi para Wrocław!" },
      { icone: "🗣️", texto: "Barreira linguística", correta: false, feedback: "Não, não foi a barreira linguística que mais impactou a Ana. Porém, se quiseres explorar esse problema, podes conhecer a história da Rita, que foi para Madrid!" },
      { icone: "❄️", texto: "Clima", correta: false, feedback: "Não, não foi o clima que mais impactou a Ana. Porém, se quiseres explorar esse problema, podes conhecer a história da Sofia, que foi para Budapeste!" }
    ],
    desenvolvimento: "A Ana não teve saudades de casa nas primeiras semanas. O que sentiu foi maioritariamente a solidão e a sensação de “não pertença”, que a fizeram questionar se era “realmente uma pessoa tão independente como achava”. Mostrou-se também aborrecida por ter de estar dependente de tudo para sobreviver (Google Lens para traduzir as compras do supermercado, o GPS para qualquer caminho). Sentia-se desconfortável e fora de controlo. Ainda assim, fatores como o frio, a falta de luz e a personalidade dos finlandeses não foram choques para ela.",
    oQueFez: "Tentava constantemente lembrar-se de que “tudo era uma fase” e que era normal não saber nada sobre um sítio novo e tirar tempo para si, mesmo numa experiência que exige socialização constante.",
    conselho: "Não vás com expectativas. Vai ser “sempre diferente do que se imagina ou se vê de outras pessoas”."
  },
  helsinki: {
    pergunta: "Que problema achas que o Tomás encontrou em Helsinki?",
    opcoes: [
      { icone: "🏠", texto: "Saudade de casa", correta: true, feedback: "Isso mesmo, acertaste! Agora vais conhecer melhor a história do Tomás." },
      { icone: "🫂", texto: "Solidão", correta: false, feedback: "Não, não foi a solidão que mais impactou o Tomás. Porém, se quiseres explorar esse problema, podes conhecer a história da Ana, que foi para Vaasa!" },
      { icone: "🌍", texto: "Choque cultural", correta: false, feedback: "Não, não foi o choque cultural que mais impactou o Tomás. Porém, se quiseres explorar esse problema, podes conhecer a história da Joana, que foi para Wrocław!" },
      { icone: "🗣️", texto: "Barreira linguística", correta: false, feedback: "Não, não foi a barreira linguística que mais impactou o Tomás. Porém, se quiseres explorar esse problema, podes conhecer a história da Rita, que foi para Madrid!" },
      { icone: "❄️", texto: "Clima", correta: false, feedback: "Não, não foi o clima que mais impactou o Tomás. Porém, se quiseres explorar esse problema, podes conhecer a história da Sofia, que foi para Budapeste!" }
    ],
    desenvolvimento: "O Tomás foi sozinho e não sentiu uma ligação muito forte com quem conheceu. Teve muitas saudades de casa e dos amigos de Portugal: mensagens que ficavam sem resposta, o afastamento, não estar presente em celebrações importantes (como aniversários). Sentiu muito isto no início e foi aumentando. “É como se a vida estivesse a passar e eu estivesse no mesmo sítio onde fiquei”.",
    oQueFez: "Escreveu muitos postais e cartas aos amigos (bem como as recebeu), e fez imensas chamadas com a família quando sentia mais necessidade. As saudades não desapareceram, mas ajudaram-no a continuar a viver o seu Erasmus.",
    conselho: "Vai ao máximo de eventos possíveis no início para tentares criar laços com as pessoas, mas também não te obrigues a ir onde não queres: “O Erasmus é ótimo para construir do zero a pessoa que queremos ser”."
  },
  madrid: {
    pergunta: "Que problema achas que a Rita encontrou em Madrid?",
    opcoes: [
      { icone: "🏠", texto: "Saudade de casa", correta: true, feedback: "Isso mesmo, acertaste! Tanto as saudades de casa como a barreira linguística afetaram mais a Rita, e agora vais conhecer melhor a sua história." },
      { icone: "🫂", texto: "Solidão", correta: false, feedback: "Não, não foi a solidão que mais impactou a Rita. Porém, se quiseres explorar esse problema, podes conhecer a história da Madalena, que foi para Siena!" },
      { icone: "🌍", texto: "Choque cultural", correta: false, feedback: "Não, não foi o choque cultural que mais impactou a Rita. Porém, se quiseres explorar esse problema, podes conhecer a história da Joana, que foi para Wrocław!" },
      { icone: "🗣️", texto: "Barreira linguística", correta: true, feedback: "Isso mesmo, acertaste! Tanto as saudades de casa como a barreira linguística afetaram mais a Rita, e agora vais conhecer melhor a sua história." },
      { icone: "❄️", texto: "Clima", correta: false, feedback: "Não, não foi o clima que mais impactou a Rita. Porém, se quiseres explorar esse problema, podes conhecer a história da Sofia, que foi para Budapeste!" }
    ],
    desenvolvimento: "Madrid parece tão perto de Portugal que se pensa que “aqui não vai haver problemas”. Era isto que a Rita também achava. E mesmo assim sentiu um choque: uma barreira da língua que não esperava, e os espanhóis não faziam grande esforço para a perceber. Sentiu-se perdida e a questionar-se “O que é que eu vou fazer?”. Sentia saudades da comida, da família mais afastada e da cadela (com quem era impossível falar por chamada). Estas saudades ficavam mais fortes em datas especiais. Às vezes, culpava-se por estar em baixo, porque isso é algo que não se fala muito e não tinha noção do quão normal era.",
    oQueFez: "Chamadas e mensagens e, por privilégio, voltar a Portugal algumas vezes. Mas diz a verdade: “quando desligava a chamada, ainda sentia mais saudades”. Nem todas as estratégias resolvem tudo, e está tudo bem.",
    conselho: null // Madrid não tem conselho
  },
  budapeste: {
    pergunta: "Que problema achas que a Sofia encontrou em Budapeste?",
    opcoes: [
      { icone: "🏠", texto: "Saudade de casa", correta: true, feedback: "Isso mesmo, acertaste! Tanto as saudades de casa como o choque cultural, a barreira linguística e o clima afetaram a Sofia. Aqui, podes perceber como não existe só um único fator que contribua para as dificuldades. Muitas das vezes, são muitos! Agora vais conhecer melhor a história da Sofia." },
      { icone: "🫂", texto: "Solidão", correta: false, feedback: "Não, não foi a solidão que mais impactou a Sofia. Porém, se quiseres explorar esse problema, podes conhecer a história da Ana, que foi para Vaasa!" },
      { icone: "🌍", texto: "Choque cultural", correta: true, feedback: "Isso mesmo, acertaste! Tanto as saudades de casa como o choque cultural, a barreira linguística e o clima afetaram a Sofia. Aqui, podes perceber como não existe só um único fator que contribua para as dificuldades. Muitas das vezes, são muitos! Agora vais conhecer melhor a história da Sofia." },
      { icone: "🗣️", texto: "Barreira linguística", correta: true, feedback: "Isso mesmo, acertaste! Tanto as saudades de casa como o choque cultural, a barreira linguística e o clima afetaram a Sofia. Aqui, podes perceber como não existe só um único fator que contribua para as dificuldades. Muitas das vezes, são muitos! Agora vais conhecer melhor a história da Sofia." },
      { icone: "❄️", texto: "Clima", correta: true, feedback: "Isso mesmo, acertaste! Tanto as saudades de casa como o choque cultural, a barreira linguística e o clima afetaram a Sofia. Aqui, podes perceber como não existe só um único fator que contribua para as dificuldades. Muitas das vezes, são muitos! Agora vais conhecer melhor a história da Sofia." }
    ],
    desenvolvimento: "A Sofia sentiu uma mistura de emoções, como já pudeste perceber – maioritariamente saudades de casa, mas em momentos muito concretos: quando não entendiam a sua língua e não faziam esforço para fazer inglês (barreira linguística), na frieza do povo húngaro em comparação com os portugueses e nos hábitos diferentes da população (como por exemplo, o centro comercial fechar “super cedo ao domingo”). Sentiu-o maioritariamente nas primeiras semanas, mas assume que quando voltou a Portugal, teve de se adaptar outra vez.",
    oQueFez: "Adotou uma mentalidade de: é uma experiência única, e todos passam por isto. Tentou sempre desabafar com a amiga que foi consigo, porque as duas se entendiam muito bem.",
    conselho: "Vai com uma mentalidade muito aberta e não vás com medo. E lembra-te: as redes sociais romantizam muito o Erasmus. É normal sentires-te em baixo em muitos momentos."
  }
};

// ---------- JOGO DE DESTINOS ----------
function iniciarJogoDestino(chave) {
  const dados = dadosDestinos[chave];
  if (!dados) return;

  const container = document.getElementById('jogo-destino');
  if (!container) return;

  const perguntaEl = container.querySelector('.pergunta-texto');
  const opcoesEl = container.querySelector('.opcoes-sentimentos');
  const resultadoEl = container.querySelector('.resultado');
  const desenvolvimentoEl = container.querySelector('.desenvolvimento');
  const devTextoEl = container.querySelector('.dev-texto');
  const devOQueFezEl = container.querySelector('.dev-oquefez');
  const devConselhoEl = container.querySelector('.dev-conselho');
  const conselhoTitulo = container.querySelector('.conselho-titulo');

  if (perguntaEl) perguntaEl.textContent = dados.pergunta;
  
  if (devTextoEl) devTextoEl.textContent = dados.desenvolvimento;
  if (devOQueFezEl) devOQueFezEl.textContent = dados.oQueFez;
  
  if (dados.conselho) {
    if (devConselhoEl) devConselhoEl.textContent = dados.conselho;
    if (conselhoTitulo) conselhoTitulo.style.display = 'block';
    if (devConselhoEl) devConselhoEl.style.display = 'block';
  } else {
    if (conselhoTitulo) conselhoTitulo.style.display = 'none';
    if (devConselhoEl) devConselhoEl.style.display = 'none';
  }

  opcoesEl.innerHTML = '';

  dados.opcoes.forEach((op) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'opcao-sentimento-btn';
    btn.type = 'button';
    btn.innerHTML = `<span class="icone">${op.icone}</span> ${op.texto}`;
    btn.setAttribute('aria-label', op.texto);

    btn.addEventListener('click', () => {
      opcoesEl.querySelectorAll('.opcao-sentimento-btn').forEach(b => {
        b.disabled = true;
        b.classList.remove('correta', 'errada');
      });

      if (op.correta) {
        btn.classList.add('correta');
        resultadoEl.className = 'resultado sucesso';
        resultadoEl.querySelector('strong').textContent = '✅ ' + op.feedback;
        desenvolvimentoEl.classList.remove('escondido');
      } else {
        btn.classList.add('errada');
        resultadoEl.className = 'resultado erro';
        resultadoEl.querySelector('strong').textContent = '❌ ' + op.feedback;
      }
      resultadoEl.classList.remove('escondido');
    });

    li.appendChild(btn);
    opcoesEl.appendChild(li);
  });

  if (resultadoEl) {
    resultadoEl.classList.add('escondido');
    if (!resultadoEl.querySelector('strong')) resultadoEl.innerHTML = '<strong></strong>';
  }
  if (desenvolvimentoEl) desenvolvimentoEl.classList.add('escondido');
}

// ---------- MINI-JOGO P14 ----------
const perguntasMiniJogo = [
  { pergunta: "Quando é que as dificuldades emocionais surgem no Erasmus?", opcoes: ["Só nas primeiras semanas", "No fim", "Em fases diferentes, tanto no início como no meio e até mesmo depois de voltar", "Nunca, se tiveres amigos"], correta: 2, explicacao: "Algumas pessoas sentem mais no início, outras mais a meio, outras no fim e até mesmo depois de voltar. Não existe um momento certo para se sentir, porque depende muito de cada um." },
  { pergunta: "O que é que “romantizar” o Erasmus nas redes sociais significa?", opcoes: ["Mostrar somente o lado positivo e esconder as dificuldades", "Contar histórias de romance entre estudantes internacionais", "Falar dos estudos", "Publicar muita coisa nas plataformas"], correta: 0, explicacao: "Nas plataformas, escondem-se os sentimentos negativos associados ao Erasmus, fazendo com que os estudantes se sintam culpados por estarem em baixo." },
  { pergunta: "A Madalena disse que o Erasmus “vai ser outra muito boa parte da tua vida”. O que é que isto significa?", opcoes: ["Que o Erasmus vai ser a melhor parte da tua vida", "Que o Erasmus não é assim tão bom", "Que só se aproveita se se gastar muito dinheiro", "Que o Erasmus não tem de ser a melhor fase da tua vida para valer a pena"], correta: 3, explicacao: "Se conseguires moderar as expectativas, vais aproveitar muito mais pois não te vais comparar a versões idealizadas desta experiência." },
  { pergunta: "A Rita ligava muitas vezes à família. O que é que sentia quando desligava a chamada?", opcoes: ["Ficava ainda com mais saudades", "Ficava mais aliviada", "Ficava com vontade de ligar a toda a gente", "Não sentia nada de especial"], correta: 0, explicacao: "Às vezes, as estratégias que funcionam para uns não vão funcionar para outros. As chamadas podem ajudar e aumentar as saudades ao mesmo tempo, e isso é normal." },
  { pergunta: "Qual foi a estratégia da Joana para lidar com o choque cultural que sentiu?", opcoes: ["Ficar em casa até se sentir melhor", "Voltar a Portugal para estar com a família", "Sair da sua zona de conforto, mesmo que se sinta estranha ao fazê-lo", "Evitar falar com os locais"], correta: 2, explicacao: "A própria Joana disse “não deixar que as emoções me controlassem, mas lidar com elas”." },
  { pergunta: "Nas primeiras semanas em Vaasa, o que mais afetou a Ana?", opcoes: ["As saudades de casa", "O sabor da comida e a gastronomia diferente", "Sentir-se dependente de tudo para sobreviver", "Ter demasiado tempo livre"], correta: 2, explicacao: "Nem tudo se resume a sentir saudades de casa. Por vezes, é frustrante sentir que não temos controlo pois estamos num sítio novo e desconhecido." },
  { pergunta: "Estás a meio do teu Erasmus e estás a ter um dia mau. O que é que isto significa?", opcoes: ["Que deves voltar para Portugal", "Que é normal: há dias menos bons ao longo do processo", "Que não é para ti", "Que estás a viver a experiência de forma errada"], correta: 1, explicacao: "Faz parte da experiência ter dias menos bons. Um dia mau não apaga todos os outros bons." },
  { pergunta: "Como é que a Rita descreveu o fim do Erasmus?", opcoes: ["Só felicidade por voltar a casa", "Só tristeza por ir embora", "Um alívio por ter acabado", "Um misto de emoções, com saudade e ansiedade"], correta: 3, explicacao: "É normal querer voltar e, ao mesmo tempo, querer ficar. É difícil largar para trás uma vida que criaste durante meses!" },
  { pergunta: "Qual é a melhor maneira para lidar com as dificuldades do Erasmus?", opcoes: ["Ligar todos os dias à família", "Não existe uma única, dependendo de pessoa para pessoa e situação para situação", "Ignorar os sentimentos negativos", "Ficar em casa e isolar-se do que nos assusta"], correta: 1, explicacao: "O que te apresentei neste projeto foram múltiplas estratégias utilizadas pelos entrevistados, mas tens de experimentar e ver o que funciona contigo." },
  { pergunta: "Qual destas frases sobre o Erasmus é a mais verdadeira?", opcoes: ["Só vale a pena se for a melhor fase da tua vida", "Quem tem dificuldades não deve fazer Erasmus", "Quem se sentiu em baixo está a viver a experiência de forma muito intensa", "Pode ser incrível e difícil ao mesmo tempo, e isso é normal"], correta: 3, explicacao: "Podes ter um dia difícil seguido de um dia incrível. Sentires-te em baixo não quer dizer que estás a aproveitar de maneira errada." }
];

let indicePergunta = 0;
let respostasCertas = 0;

function iniciarMiniJogo() {
  const container = document.getElementById('minijogo');
  if (!container) return;
  indicePergunta = 0;
  respostasCertas = 0;
  mostrarPergunta();
}

function mostrarPergunta() {
  const container = document.getElementById('minijogo');
  const placar = document.getElementById('placar');
  if (!container) return;
  if (indicePergunta >= perguntasMiniJogo.length) { mostrarResultadoFinal(); return; }

  const q = perguntasMiniJogo[indicePergunta];
  if (placar) placar.classList.add('escondido');
  container.classList.remove('escondido');
  container.innerHTML = `
    <div class="pergunta-bloco">
      <p style="font-family: var(--fonte-botao); font-weight:600; margin-bottom:.5rem;">Pergunta ${indicePergunta + 1} de ${perguntasMiniJogo.length}</p>
      <h3>${q.pergunta}</h3>
      <ul class="opcoes" style="list-style:none; margin-top:1rem;"></ul>
      <div class="explicacao escondido"></div>
    </div>
  `;
  const lista = container.querySelector('.opcoes');
  const explicacao = container.querySelector('.explicacao');

  q.opcoes.forEach((op, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'opcao-btn';
    btn.type = 'button';
    btn.textContent = op;
    btn.addEventListener('click', () => {
      lista.querySelectorAll('.opcao-btn').forEach(b => b.disabled = true);
      if (idx === q.correta) {
        btn.classList.add('correta');
        respostasCertas++;
        explicacao.innerHTML = `<strong>✅ Parabéns! Acertaste!</strong><p>${q.explicacao}</p>`;
      } else {
        btn.classList.add('errada');
        lista.children[q.correta].querySelector('.opcao-btn').classList.add('correta');
        explicacao.innerHTML = `<strong>❌ Não é bem isso… mas pode ser que percebas com a explicação!</strong><p>${q.explicacao}</p>`;
      }
      explicacao.classList.remove('escondido');
      const proximoBtn = document.createElement('button');
      proximoBtn.className = 'btn btn-primario';
      proximoBtn.type = 'button';
      proximoBtn.textContent = 'Próxima pergunta →';
      proximoBtn.style.marginTop = '1rem';
      proximoBtn.addEventListener('click', () => { indicePergunta++; mostrarPergunta(); });
      explicacao.appendChild(proximoBtn);
    });
    li.appendChild(btn);
    lista.appendChild(li);
  });
}

function mostrarResultadoFinal() {
  const container = document.getElementById('minijogo');
  const placar = document.getElementById('placar');
  if (!container || !placar) return;
  container.classList.add('escondido');
  placar.classList.remove('escondido');
  let mensagem = '';
  if (respostasCertas <= 4) mensagem = 'Já aprendeste alguma coisa. Talvez, tenta explorar os testemunhos e as fases para desenvolveres ainda mais o teu conhecimento sobre o Erasmus.';
  else if (respostasCertas <= 8) mensagem = 'Já consegues compreender bem a dimensão emocional do Erasmus. Continua a explorar o projeto.';
  else mensagem = 'Parabéns! Já és um expert no assunto Erasmus e percebes tudo o que as redes não te mostram!';
  
  placar.innerHTML = `
    <p style="font-family:var(--fonte-botao); font-weight:600;">Acertaste</p>
    <div class="numero">${respostasCertas}/${perguntasMiniJogo.length}</div>
    <p style="margin:1rem 0;">${mensagem}</p>
    <button class="btn btn-secundario" type="button" onclick="iniciarMiniJogo()">Jogar outra vez</button>
    <a class="btn btn-primario" href="destinos.html">Escolher o destino</a>
    <a class="btn btn-primario" href="fases.html">Escolher a fase</a>
  `;
}

// ---------- INICIALIZAÇÃO GERAL ----------
document.addEventListener('DOMContentLoaded', () => {
  // Menu Hambúrguer
  const hamburguer = document.querySelector('.hamburguer');
  const navLinks = document.querySelector('.nav-links');
  if (hamburguer && navLinks) {
    hamburguer.addEventListener('click', () => {
      const expandido = hamburguer.getAttribute('aria-expanded') === 'true';
      hamburguer.setAttribute('aria-expanded', !expandido);
      navLinks.classList.toggle('aberto');
    });
  }

  // Acordeões antigos (caso existam noutras páginas)
  document.querySelectorAll('.acordeao-titulo').forEach(btn => {
    btn.addEventListener('click', () => {
      const expandido = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', !expandido);
      const conteudo = btn.nextElementSibling;
      if (conteudo) conteudo.classList.toggle('aberto', !expandido);
    });
  });

  // Cartões expansíveis (P10)
  document.querySelectorAll('.cartao-expansivel .ver-mais').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const cartao = e.target.closest('.cartao-expansivel');
      cartao.classList.toggle('aberto');
      btn.textContent = cartao.classList.contains('aberto') ? 'Ver menos' : 'Ver mais';
    });
  });

  // Jogo de Destinos
  const jogoEl = document.getElementById('jogo-destino');
  if (jogoEl) {
    const chave = jogoEl.dataset.destino;
    if (chave) iniciarJogoDestino(chave);
  }

  // Mini-jogo
  if (document.getElementById('minijogo')) iniciarMiniJogo();
});