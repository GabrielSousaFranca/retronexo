/* RetroNexo: temas da capa, abas de download e versão publicada. */
(function () {
  'use strict';
  var REPO = 'GabrielSousaFranca/retronexo';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var todos = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Tirado do app: nome, foto das telas, letra e três das cores de cada tema
  // (topo, base, texto, destaque e enfeite, na ordem em que aparecem na foto).
  var TEMAS = [
    ["RetroNexo","retrohub","'Oxanium'",[["Petróleo e turquesa","#0B202B","#050F17","#FFFFFF","#35D5D5","#35D5D5"],["Branco e turquesa","#F4FAFB","#DFECEF","#12262D","#006B78","#006B78"],["Vinho e coral","#2A0F1B","#12060B","#FFF4F2","#FF8272","#FF8272"]]],
    ["Cinema","cinema","'Josefin Sans'",[["Preto e dourado","#0D0B08","#000000","#F7F1E5","#E0B35A","#E0B35A"],["Preto e branco","#0E0E0E","#000000","#F5F5F5","#FFFFFF","#FFFFFF"],["Noite e prata","#0D1526","#03060D","#EEF2FA","#A9C4F0","#A9C4F0"]]],
    ["Cubo","cube","'Oxanium'",[["Índigo e âmbar","#1D1B4B","#0A0922","#FFFFFF","#FFC04D","#6C63E8"],["Branco e azul","#F3F6FC","#D3DEEF","#131C2B","#1B5FD0","#8FB0E6"],["Petróleo e turquesa","#0D3440","#051318","#F2FFFF","#4FE3DA","#1F8A99"]]],
    ["Neon","neon","'Josefin Sans'",[["Noite e rosa","#1A1020","#08050C","#FFF3FB","#FF5FB4","#4FD8FF"],["Azul e ciano","#0C1730","#04080F","#F0FAFF","#4FD8FF","#A47BFF"],["Roxo e amarelo","#1B1033","#07040F","#FFFDF0","#FFE04A","#B15CFF"]]],
    ["Televisão","television","'Barlow Condensed'",[["Madeira e laranja","#3A2416","#1A0F08","#FFF3E3","#FF9F43","#9A6236"],["Rosa e vinho","#FADDE4","#F1C3CF","#3A1020","#97204A","#D58AA0"],["Grafite e verde","#23272B","#0E1012","#F1F5F2","#63E08A","#545B63"]]],
    ["Álbum de figurinhas","album","'Nunito'",[["Verde e amarelo","#0F6B3C","#074023","#FFFFFF","#FFE04A","#FFD23F"],["Creme e vinho","#F6EDDC","#E3D2B4","#2B1A14","#7C1730","#B98A4E"],["Grafite e turquesa","#24292E","#0F1215","#F4F8FA","#5FE0D8","#2E7F85"]]],
    ["Vinil","vinyl","'Josefin Sans'",[["Café e creme","#2B1D17","#120B08","#FFF4E4","#F0C987","#7A5238"],["Branco e azul","#F6F8FB","#E1E7EF","#141C26","#1B5FD0","#A9B9CC"],["Creme e telha","#F7EEDD","#E8D9BD","#2A1B12","#9C3D17","#C9A878"]]],
    ["Máquina de jogos","vending","'Nunito'",[["Vermelho e amarelo","#3B0E12","#190507","#FFFFFF","#FFD23F","#C4202B"],["Azul e branco","#DDEBFA","#B4CEEA","#0E2238","#0B4FA8","#2B76D2"],["Menta e coral","#E2F6EE","#B7E2D1","#12302A","#A83223","#3FA98A"]]],
    ["Fita cassete","cassette","'Barlow Condensed'",[["Creme e laranja","#F4E8D2","#E6D3B1","#2A1A10","#99340A","#E28A3C"],["Turquesa e rosa","#0F4B52","#07292E","#F2FFFE","#FFA3C4","#2FA5A5"],["Lilás e roxo","#EDE4FA","#D5C4EF","#20143A","#5A2AA8","#A98ADB"]]],
    ["Aquário","bubbles","'Nunito'",[["Azul profundo","#0A4A7A","#03182C","#FFFFFF","#7FE0FF","#4FB3E0"],["Raso e azul","#DDF6FA","#A5DCE8","#0A2A36","#004F70","#4BAFC6"],["Abismo e âmbar","#0C1A22","#020608","#F1F8FA","#FFC24D","#2F6278"]]],
    ["Vitrine","showcase","'Josefin Sans'",[["Preto e branco","#17181A","#000000","#FFFFFF","#E4E7EB","#5A5F66"],["Branco e grafite","#FFFFFF","#DDE1E6","#15181C","#343B44","#A9B1BB"],["Esmeralda e ouro","#06352A","#02130F","#F3FBF7","#F0CB6E","#1F7D62"]]],
    ["Quadrinhos","comic","'Archivo'",[["Papel e vermelho","#FFF7E2","#FBE9C0","#141210","#C4161C","#FFC928"],["Noite e limão","#14161F","#07080C","#F8FAF0","#C9F23C","#5B3FD0"],["Amarelo e azul","#FFDB45","#FFC928","#14131A","#1A3FA8","#FFFFFF"]]],
    ["Embarque","board","'Barlow Condensed'",[["Preto e amarelo","#1A1B1E","#0A0B0C","#FFFFFF","#FFD33D","#8A7420"],["Branco e azul","#F3F5F8","#DCE2EA","#141C26","#164FB0","#9DB6DB"],["Areia e telha","#F3EADB","#E0CFB2","#2B1F14","#8F3512","#C99F76"]]],
    ["Estante","shelf","'Josefin Sans'",[["Nogueira e âmbar","#2A1A12","#140B07","#FFF5E9","#F0B45C","#B8743A"],["Branco e azul","#F6F7F9","#E4E8EE","#17202B","#1553BC","#9FB2C8"],["Carvalho e verde","#F4E8D6","#E7D5BA","#2C2013","#2F5E2E","#A9743C"]]],
    ["Vidro","glass","'Nunito'",[["Azul e gelo","#10233F","#060D18","#FFFFFF","#9AD6FF","#4F7BFF"],["Neve e azul","#EAF2FB","#CFDFF1","#10202F","#0F58A8","#8EC2F0"],["Pôr do sol","#43182A","#16070D","#FFF5F0","#FFB27A","#FF5F8A"]]],
    ["Mosaico","mosaic","'Nunito'",[["Branco e azul","#F5F8FD","#E4ECF8","#17233A","#2D62D8","#2D62D8"],["Noite e rosa","#241A2C","#120D17","#FAF2FA","#FF9BD2","#FF9BD2"],["Pêssego e laranja","#FFF3EA","#FCE1CF","#3A2015","#9E3F0D","#9E3F0D"]]],
    ["Cartucho","cartridge","'Archivo'",[["Cinza e roxo","#DADBE2","#C0C2CC","#1D1C26","#55308A","#8C8E9C"],["Verde e amarelo","#123C22","#07190E","#F6FFF0","#FFDF4F","#33774A"],["Azul e ciano","#0D2347","#050E1E","#F0F8FF","#4FD8F2","#33548C"]]],
    ["Mapa","world","'Nunito'",[["Campo e sol","#1E5B34","#123F24","#FFFFFF","#FFDC5C","#C9A45C"],["Neve e framboesa","#F1F7FC","#D6E6F2","#14202B","#A3154B","#7FA5C2"],["Deserto e mar","#F3DDA6","#E7C67F","#33210C","#0B5570","#A5702E"]]],
    ["Mural","mural","'Nunito'",[["Cortiça e vermelho","#DDB680","#CDA167","#23150A","#7E1010","#7A4E22"],["Vinho e creme","#4A1722","#300E16","#FFF5E9","#FFCF9E","#86404E"],["Parede e mostarda","#F1EDE6","#DFD8CC","#26221C","#7A4A00","#B9AD98"]]],
    ["Baralho","deck","'Barlow Condensed'",[["Feltro e dourado","#0E3B2A","#051A12","#FFF9E8","#F2CC6B","#F2CC6B"],["Branco e preto","#F5F5F3","#E3E3DF","#141414","#1C1C1C","#B3131B"],["Noite e rosa","#241A2C","#120D17","#FAF2FA","#FF9BD2","#FF9BD2"]]],
    ["Revista","magazine","'Archivo'",[["Branco e vermelho","#FFFFFF","#F3F3F3","#141414","#D3161F","#D3161F"],["Preto e limão","#101010","#1A1A1A","#F7F7F2","#C9F23C","#C9F23C"],["Amarelo e preto","#FFD83D","#FFCB1F","#141414","#1C1C1C","#B3131B"]]],
    ["Fliperama","arcade","'Oxanium'",[["Roxo e rosa","#220A45","#07020F","#F8EEFF","#FF5CC6","#6A5CFF"],["Verde e limão","#062B1C","#010B07","#EBFFF2","#7DFF5A","#00C2A8"],["Azul e ciano","#061A45","#01050F","#E8F5FF","#2CE1FF","#7A5CFF"]]],
    ["8 Bits","pixel","'Jersey 15'",[["Verde de bolso","#CBD592","#B9C47E","#1A2610","#34501A","#34501A"],["Preto e branco","#141414","#000000","#F4F4F4","#FFFFFF","#FFFFFF"],["Roxo e menta","#2B1B47","#180E2A","#EFFFF6","#7CF0BE","#7CF0BE"]]],
    ["Computador","desktop","'Barlow Condensed'",[["Verde-água e azul","#0B5F5F","#084A4A","#FFFFFF","#FFE27A","#1C3C8C"],["Areia e marinho","#EDE3CC","#DCCFB1","#1C1A14","#1F3F77","#1F3F77"],["Preto e verde","#050A06","#000000","#D6FFDF","#46E86A","#0E5A24"]]],
    ["Clássico","classic","'Nunito'",[["Azul e amarelo","#0F357F","#071B45","#FFFFFF","#FFD23F","#FFD23F"],["Creme e azul","#F3ECD9","#E4DABF","#1E2330","#1F4E9E","#1F4E9E"],["Terminal verde","#06190D","#020A05","#D5FFE0","#3CE67A","#3CE67A"]]],
    ["Portátil","handheld","'Nunito'",[["Cinza e uva","#E4E5EA","#CFD1D9","#1D1C26","#7A2A5E","#7A2A5E"],["Noite e turquesa","#10202A","#060D12","#F0FBFD","#35D5D5","#35D5D5"],["Vinho e coral","#2A0F1B","#12060B","#FFF4F2","#FF8272","#FF8272"]]],
    ["Metrô","metro","'Barlow Condensed'",[["Branco e azul","#FFFFFF","#F0F2F5","#12161C","#0B4FA8","#9FB2C8"],["Noite e amarelo","#11151D","#080A0E","#F4F6FA","#FFD24A","#39445A"],["Creme e vermelho","#F8F2E6","#ECE2CE","#211A14","#B01E23","#C4B08E"]]],
    ["Painéis","panels","'Archivo'",[["Preto e branco","#141416","#060607","#F6F6F6","#FFFFFF","#FFFFFF"],["Branco e vermelho","#FBFBFB","#ECECEE","#151515","#C4121C","#C4121C"],["Floresta e menta","#0E231C","#06100D","#EEF8F3","#57D9A3","#57D9A3"]]],
    ["Galáxia","galaxy","'Oxanium'",[["Noite e dourado","#0B1030","#03040F","#F3F4FF","#FFD166","#8C7BFF"],["Lavanda e roxo","#EFEAFB","#DCD3F5","#241A42","#5B2DB5","#B79BEA"],["Preto e ciano","#06141A","#010406","#EAFBFF","#4FE3F2","#4F7BFF"]]],
    ["Carrossel","carousel","'Barlow Condensed'",[["Grafite e laranja","#1A1E25","#0B0D10","#F5F5F2","#FF8A3D","#FF8A3D"],["Branco e azul","#F7F9FC","#E3E9F1","#141C26","#1B5FD0","#1B5FD0"],["Areia e telha","#F6EFE3","#E9DDC9","#2B1F14","#9C3D17","#9C3D17"]]]
  ];
  var BRACO = 'M-4.384-6.93-10-12.546V-26.5Q-10-31-5.5-31H5.5Q10-31 10-26.5V-12.546L4.384-6.93A8.2 8.2 0 0 0-4.384-6.93Z';
  var simbolo = '<svg viewBox="-31 -31 62 62" aria-hidden="true">' + [0, 90, 180, 270].map(function (g) {
    return '<path d="' + BRACO + '" transform="rotate(' + g + ')" fill="' + (g === 90 ? '#FF7A66' : '#35D5D5') + '"/>';
  }).join('') + '<circle r="4.6" fill="currentColor"/></svg>';
  todos('[data-simbolo]').forEach(function (e) { e.innerHTML = simbolo; });

  var tema = 0, cor = 0, tela = $('#tela'), raiz = document.documentElement, pedido = 0;
  function luz(h) {
    return [1, 3, 5].reduce(function (t, i, k) { var c = parseInt(h.substr(i, 2), 16) / 255; c = c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); return t + c * [.2126, .7152, .0722][k]; }, 0);
  }
  function foto(i) { return 'telas/' + TEMAS[(i + TEMAS.length) % TEMAS.length][1] + '.webp?v=8'; }
  // A tela nova entra pelo lado do botão. Só troca quando a foto já chegou, para nunca piscar vazia.
  function mostrar(lado) {
    var meu = ++pedido, img = new Image(), onde = cor * 50;
    img.onload = function () {
      if (meu !== pedido) return;
      var velha = tela.lastElementChild, nova = document.createElement('div');
      nova.className = 'foto' + (lado && velha ? ' vem-' + lado : '');
      nova.style.backgroundImage = 'url("' + img.src + '")';
      nova.style.backgroundPosition = '0 ' + onde + '%';
      tela.appendChild(nova);
      while (tela.children.length > 2) tela.removeChild(tela.firstElementChild);
      // Deixa prontas as fotos dos temas vizinhos.
      [tema + 1, tema - 1].forEach(function (i) { new Image().src = foto(i); });
    };
    img.src = foto(tema);
  }
  function vestir(lado) {
    var t = TEMAS[tema], c = t[3][cor];
    ['--a', '--b', '--ink', '--acc', '--dec'].forEach(function (v, i) { raiz.style.setProperty(v, c[i + 1]); });
    raiz.style.setProperty('--disp', t[2]);
    raiz.style.setProperty('--on', luz(c[4]) > .3 ? '#04161c' : '#ffffff');
    raiz.toggleAttribute('data-claro', luz(c[1]) > .4);
    var barra = $('meta[name=theme-color]');
    if (barra) barra.content = c[1];
    if (tela) {
      mostrar(lado);
      $('#tema').textContent = t[0];
      $('#qual').textContent = 'Tema ' + (tema + 1) + ' de ' + TEMAS.length + ', em ' + c[0].toLowerCase() + '.';
      $('#anuncio').textContent = 'Tema ' + t[0] + ', cores ' + c[0].toLowerCase();
    }
  }
  try {
    var salvo = (localStorage.getItem('retronexo-visual') || '0.0').split('.');
    tema = Math.min(TEMAS.length - 1, Math.max(0, parseInt(salvo[0], 10) || 0));
    cor = Math.min(2, Math.max(0, parseInt(salvo[1], 10) || 0));
  } catch (e) { /* sem memória no navegador */ }
  vestir();

  function mover(lado) {
    if (lado === 'direita' || lado === 'esquerda') {
      tema = (tema + (lado === 'direita' ? 1 : TEMAS.length - 1)) % TEMAS.length;
      cor = 0;
    } else cor = (cor + (lado === 'baixo' ? 1 : 2)) % 3;
    vestir(lado);
    try { localStorage.setItem('retronexo-visual', tema + '.' + cor); } catch (e) { /* idem */ }
  }
  todos('.pad button,.vira').forEach(function (b) { b.addEventListener('click', function () { mover(b.dataset.lado); }); });
  var pad = $('.pad');
  if (pad) {
    var TECLAS = { ArrowRight: 'direita', ArrowLeft: 'esquerda', ArrowUp: 'cima', ArrowDown: 'baixo' };
    // As setas do teclado só valem com o direcional em foco: fora dele, elas rolam a página.
    pad.addEventListener('keydown', function (e) {
      var lado = TECLAS[e.key];
      if (!lado) return;
      e.preventDefault();
      var b = $('[data-lado=' + lado + ']', pad);
      b.classList.add('on');
      setTimeout(function () { b.classList.remove('on'); }, 130);
      mover(lado);
    });
    var x0 = null, y0 = 0;
    tela.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    window.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) mover(dx < 0 ? 'direita' : 'esquerda');
    });
  }

  // Demonstração da tradução.
  var traduzir = $('#traduzir');
  if (traduzir) {
    var FALAS = [['The blue crystal is glowing.', 'Do you want to touch it?', 'Traduzir para o português'], ['O cristal azul está brilhando.', 'Você quer tocar nele?', 'Voltar ao original']];
    var fala = 0;
    traduzir.addEventListener('click', function () {
      fala = 1 - fala;
      $('#l1').textContent = FALAS[fala][0];
      $('#l2').textContent = FALAS[fala][1];
      traduzir.textContent = FALAS[fala][2];
    });
  }

  // JOGAR JUNTO: o que um faz aparece na tela do outro
  var mesa = $('#mesa');
  if (mesa) {
    var LANCES = {
      duo: [['Você pula', 'pula1', 'O seu boneco pulou nas duas telas.'], ['Seu amigo pula', 'pula2', 'O boneco do seu amigo pulou nas duas telas.']],
      cabo: [['Trocar', 'trocou', 'Cada um ficou com o do outro.']],
      radio: [['Ultrapassar', 'passou', 'Quem estava atrás passou para a frente, nas duas telas.']]
    };
    var piscar = function (classe) {
      mesa.classList.remove(classe);
      void mesa.offsetWidth;
      mesa.classList.add(classe);
    };
    var lances = $('#lances');
    var trocarModo = function (modo) {
      mesa.className = 'mesa';
      todos('[data-modo]').forEach(function (b) { if (b !== mesa) b.setAttribute('aria-pressed', b.dataset.modo === modo); });
      // Em SVG, "hidden" só vale como atributo.
      todos('[data-cena]').forEach(function (g) { if (g.getAttribute('data-cena') === modo) g.removeAttribute('hidden'); else g.setAttribute('hidden', ''); });
      todos('[data-sobre]').forEach(function (d) { d.hidden = d.dataset.sobre !== modo; });
      lances.textContent = '';
      LANCES[modo].forEach(function (l, n) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = n ? 'btn vazado' : 'btn';
        b.textContent = l[0];
        b.addEventListener('click', function () {
          piscar('passa');
          if (modo === 'duo') piscar(l[1]); else mesa.classList.toggle(l[1]);
          if (modo === 'radio') piscar('corre');
          $('#lance').textContent = l[2];
        });
        lances.appendChild(b);
      });
    };
    todos('.modos button').forEach(function (b) { b.addEventListener('click', function () { trocarModo(b.dataset.modo); }); });
    trocarModo('duo');
  }

  // COMUNIDADE: com o convite preenchido, os links do Discord aparecem no site
  var DISCORD = '';
  if (DISCORD) todos('[data-discord]').forEach(function (e) {
    e.hidden = false;
    todos('a', e).forEach(function (a) { a.href = DISCORD; a.rel = 'noopener'; });
  });

  // DOWNLOAD
  var abas = todos('.abas a');
  if (abas.length) {
    var abrir = function (qual) {
      abas.forEach(function (a) {
        var sim = a.dataset.aba === qual;
        a.setAttribute('aria-selected', sim);
        a.tabIndex = sim ? 0 : -1;
        $('#painel-' + a.dataset.aba).hidden = !sim;
      });
    };
    var pelaPagina = function () {
      var h = location.hash.slice(1);
      var a = navigator.userAgent;
      abrir($('#painel-' + (h || 'x').replace(/\W/g, '')) ? h : /iPhone|iPad|iPod/.test(a) ? 'iphone' : /Windows NT/.test(a) ? 'windows' : 'android');
    };
    abas.forEach(function (a, i) {
      a.addEventListener('click', function (e) { e.preventDefault(); history.replaceState(null, '', a.hash); abrir(a.dataset.aba); });
      a.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        var outra = abas[(i + (e.key === 'ArrowRight' ? 1 : abas.length - 1)) % abas.length];
        outra.focus();
        outra.click();
      });
    });
    window.addEventListener('hashchange', pelaPagina);
    pelaPagina();
  }
  var copiar = $('#copiar');
  if (copiar) copiar.addEventListener('click', function () {
    var link = location.href.split('#')[0] + '#iphone';
    var feito = function () { copiar.textContent = 'Link copiado'; };
    var mostrar = function () { copiar.textContent = link; };
    if (navigator.clipboard) navigator.clipboard.writeText(link).then(feito, mostrar); else mostrar();
  });

  // Mostra a versão publicada. Se a consulta falhar, os botões continuam funcionando.
  var botoes = todos('[data-arquivo]');
  if (botoes.length && window.fetch) fetch('https://api.github.com/repos/' + REPO + '/releases/latest').then(function (r) {
    if (r.status === 404) return { assets: [] };
    if (!r.ok) throw 0;
    return r.json();
  }).then(function (v) {
    if ($('#codigo')) $('#codigo').hidden = !v.assets.some(function (x) { return x.name === 'RetroNexo-codigo.zip'; });
    botoes.forEach(function (b) {
      var a = v.assets.filter(function (x) { return x.name === b.dataset.arquivo; })[0];
      var info = todos('[data-info="' + b.dataset.arquivo + '"]');
      if (!a) {
        b.removeAttribute('href');
        b.setAttribute('role', 'link');
        b.setAttribute('aria-disabled', 'true');
        info.forEach(function (e) { e.textContent = 'Este arquivo ainda não foi publicado. Volte em breve.'; });
        return;
      }
      info.forEach(function (e) { e.textContent = (v.name || v.tag_name) + ', ' + Math.round(a.size / 1048576) + ' MB, publicado em ' + new Date(v.published_at).toLocaleDateString('pt-BR') + '.'; });
    });
  }).catch(function () { /* fica o texto que já está na página */ });
})();
