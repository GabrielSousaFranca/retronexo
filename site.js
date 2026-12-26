/* RetroNexo: temas da capa, abas de download e versão publicada. */
(function () {
  'use strict';
  var REPO = 'GabrielSousaFranca/retronexo';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var todos = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Cores tiradas do app: topo, base, texto, destaque, enfeite e a letra dos títulos.
  var TEMAS = [
    ['RetroNexo', '#0B202B', '#050F17', '#FFFFFF', '#35D5D5', '#35D5D5', "'Oxanium'"],
    ['Televisão', '#3A2416', '#1A0F08', '#FFF3E3', '#FF9F43', '#9A6236', "'Barlow Condensed'"],
    ['Mapa', '#1E5B34', '#123F24', '#FFFFFF', '#FFDC5C', '#C9A45C', "'Nunito'"],
    ['Vinil', '#17182B', '#08090F', '#F6F4FF', '#FF8272', '#454A86', "'Josefin Sans'"],
    ['8 Bits', '#CBD592', '#B9C47E', '#1A2610', '#34501A', '#34501A', "'Jersey 15'"],
    ['Fita cassete', '#F4E8D2', '#E6D3B1', '#2A1A10', '#99340A', '#E28A3C', "'Barlow Condensed'"],
    ['Aquário', '#0A4A7A', '#03182C', '#FFFFFF', '#7FE0FF', '#4FB3E0', "'Nunito'"],
    ['Computador', '#0B5F5F', '#084A4A', '#FFFFFF', '#FFE27A', '#1C3C8C', "'Barlow Condensed'"]
  ];
  // Jogos inventados: nenhum deles existe.
  var JOGOS = [['Cometa Zero', '#5B3FD0'], ['Dino Sorvete', '#E0567A'], ['Rali Lunar', '#D9822B'], ['Torre de Areia', '#1F8A70'], ['Caverna Azul', '#2467C9']];
  var ARTE = [
    '<rect width="100" height="100" fill="#1c1250"/><path d="M0 74 100 40v60H0z" fill="#3a22a0"/><circle cx="66" cy="34" r="17" fill="#ffd166"/><path d="M52 44 6 78l38-24z" fill="#ff8b5e"/><path d="M58 50 26 88l36-32z" fill="#ffd166"/><g fill="#fff"><circle cx="18" cy="20" r="1.6"/><circle cx="38" cy="12" r="1.2"/><circle cx="88" cy="70" r="1.6"/><circle cx="30" cy="40" r="1"/></g>',
    '<rect width="100" height="100" fill="#ffc2d1"/><circle cx="50" cy="118" r="52" fill="#fff0f3"/><path d="M38 58h24l-12 34z" fill="#d98e4a"/><path d="M30 58c-4-26 10-38 24-38 16 0 20 12 20 20h-14c12 2 14 10 12 18z" fill="#3fb37f"/><circle cx="58" cy="32" r="3.4" fill="#0d2b20"/><path d="M34 34l-8-4 6 11-8 0 7 8" fill="#2a8a60"/>',
    '<rect width="100" height="100" fill="#26140c"/><circle cx="74" cy="26" r="14" fill="#f7e3b5"/><path d="M0 76q25-16 50 0t50-4v28H0z" fill="#e0913f"/><path d="M24 62l8-14h26l12 12 10 2v8H24z" fill="#e23d3d"/><path d="M36 58l4-7h14l7 7z" fill="#bfe9ff"/><circle cx="38" cy="71" r="7" fill="#111"/><circle cx="68" cy="71" r="7" fill="#111"/><circle cx="38" cy="71" r="3" fill="#ddd"/><circle cx="68" cy="71" r="3" fill="#ddd"/>',
    '<rect width="100" height="100" fill="#8fdcc9"/><circle cx="20" cy="22" r="10" fill="#fff6d8"/><path d="M0 82h100v18H0z" fill="#d9a553"/><path d="M30 82V48h8v-8h8v8h8v-8h8v8h8v34z" fill="#f0c674"/><path d="M42 40V24h16v16z" fill="#e2b25c"/><path d="M50 24V10l14 6-14 5" fill="#e23d3d"/><path d="M45 82V68a5 5 0 0 1 10 0v14z" fill="#7a4e1e"/>',
    '<rect width="100" height="100" fill="#07203f"/><path d="M0 0h100v20L88 44 76 18 62 38 48 16 34 42 20 20 8 34 0 24z" fill="#12457f"/><path d="M0 100V78l16-14 14 14 18-18 20 20 14-12 18 14v18z" fill="#0f3a6c"/><path d="M50 38l12 14-12 22-12-22z" fill="#6fe0ff"/><path d="M50 38v36L38 52z" fill="#b9f2ff"/>'
  ];
  var arte = function (i) { return '<svg class="capinha" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + ARTE[(i + 50) % 5] + '</svg>'; };
  var caixa = function (i, estilo) { return '<div style="position:absolute;overflow:hidden;' + estilo + '">' + arte(i) + '</div>'; };
  var BRACO = 'M-4.384-6.93-10-12.546V-26.5Q-10-31-5.5-31H5.5Q10-31 10-26.5V-12.546L4.384-6.93A8.2 8.2 0 0 0-4.384-6.93Z';
  var simbolo = '<svg viewBox="-31 -31 62 62" aria-hidden="true">' + [0, 90, 180, 270].map(function (g) {
    return '<path d="' + BRACO + '" transform="rotate(' + g + ')" fill="' + (g === 90 ? '#FF7A66' : '#35D5D5') + '"/>';
  }).join('') + '<circle r="4.6" fill="currentColor"/></svg>';
  todos('[data-simbolo]').forEach(function (e) { e.innerHTML = simbolo; });

  var ICONES = ['M4 5h7v14H4zM13 5h7v14h-7z', 'M12 20 4.5 12.5a4.6 4.6 0 0 1 7.5-5 4.6 4.6 0 0 1 7.5 5z', 'M12 7v5l3.5 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 21 21', 'M4 9h16l-1 11H5zM8 9a4 4 0 0 1 8 0'];
  var pe = '<div class="pe">' + ICONES.map(function (d) { return '<svg viewBox="0 0 24 24"><path d="' + d + '"/></svg>'; }).join('') + '</div>';
  var cab = '<div class="cab">' + simbolo + 'RetroNexo</div>';
  var nome = function (j) { return '<div class="nome">' + JOGOS[j][0] + '<small>' + (j + 1) + ' de 5</small></div>'; };

  function retronexo(j) {
    var bolas = ICONES.map(function (d, i) {
      return '<i style="position:absolute;top:420px;left:' + (16 + i * 56) + 'px;width:48px;height:48px;border-radius:50%;border:1px solid var(--line);background:var(--sur);display:grid;place-items:center"><svg viewBox="0 0 24 24" width="22" fill="none" stroke="var(--acc)" stroke-width="1.8" stroke-linejoin="round"><path d="' + d + '"/></svg></i>';
    }).join('');
    return cab + '<b style="position:absolute;top:80px;left:22px;font-size:17px">Continuar jogando</b>' +
      caixa(j, 'left:22px;top:112px;width:190px;height:190px;border-radius:16px;box-shadow:0 0 0 3px var(--acc)') +
      caixa(j + 1, 'left:226px;top:127px;width:160px;height:160px;border-radius:16px') +
      '<b style="position:absolute;left:22px;top:320px;font-size:22px">' + JOGOS[j][0] + '</b><span style="position:absolute;left:22px;top:350px;color:var(--soft);font-size:14px">Jogado ontem</span>' + bolas +
      '<div style="position:absolute;left:22px;right:22px;top:498px;height:52px;border-radius:14px;background:var(--acc);color:var(--on);display:grid;place-items:center;font-weight:700">Continuar</div>';
  }
  function televisao(j) {
    return cab + '<svg style="position:absolute;top:76px;left:90px" width="124" height="54" stroke="var(--soft)" stroke-width="3" stroke-linecap="round"><path d="M62 52 18 8M62 52l44-44"/><circle cx="18" cy="8" r="3"/><circle cx="106" cy="8" r="3"/></svg>' +
      '<div style="position:absolute;left:18px;right:18px;top:128px;height:322px;border-radius:24px;background:linear-gradient(#b17a4b,#8a5530 45%,#5f3a20);box-shadow:0 12px 26px rgb(0 0 0/.45)"></div>' +
      caixa(j, 'left:34px;top:144px;width:236px;height:216px;border-radius:26px;border:8px solid #0b0c0b') +
      '<div style="position:absolute;left:42px;top:152px;width:220px;height:200px;border-radius:20px;background:repeating-linear-gradient(#0000 0 2px,rgb(0 0 0/.2) 2px 4px),radial-gradient(#0000 55%,rgb(0 0 0/.6))"></div>' +
      '<b style="position:absolute;right:54px;top:162px;color:#7CFF8E;font-size:18px">CH 0' + (j + 1) + '</b>' +
      '<div style="position:absolute;left:44px;top:382px;width:118px;height:46px;background:repeating-linear-gradient(rgb(0 0 0/.55) 0 3px,#0000 3px 8px)"></div>' +
      '<div style="position:absolute;left:206px;top:376px;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#dadada,#6e6e6e);border:4px solid #241409;transform:rotate(' + j * 36 + 'deg)"><i style="position:absolute;left:21px;top:3px;width:5px;height:19px;border-radius:3px;background:#FF9F43"></i></div>' +
      '<svg style="position:absolute;top:448px;left:60px" width="184" height="22" stroke="#120a05" stroke-width="9" stroke-linecap="round"><path d="M18 0 8 18M166 0l10 18"/></svg>' + nome(j) + pe;
  }
  function mapa(j) {
    var xs = [152, 226, 164, 74, 128], s = '';
    for (var i = 0; i < 4; i++) {
      var y = 108 + i * 126, x = xs[i], c = JOGOS[(j + i) % 5][1];
      s += '<div style="position:absolute;left:' + (x - 37) + 'px;top:' + (y - 37) + 'px;width:74px;height:74px;border-radius:50%;overflow:hidden;border:5px solid ' + (i ? c : 'var(--acc)') + ';box-shadow:0 0 0 2px #fff,0 6px 0 rgb(0 0 0/.35)">' + arte(j + i) + '</div>' +
        '<b style="position:absolute;left:' + (x - 70) + 'px;top:' + (y + 44) + 'px;width:140px;text-align:center;font-size:12.5px"><span style="background:color-mix(in srgb,var(--ink) 12%,var(--a));padding:3px 9px;border-radius:9px">' + JOGOS[(j + i) % 5][0] + '</span></b>';
    }
    var d = 'M152 62V108C152 170 226 172 226 234S164 298 164 360 74 424 74 486 128 560 128 620';
    return '<svg style="position:absolute;inset:0" width="304" height="630" fill="none"><path d="' + d + '" stroke="rgb(0 0 0/.3)" stroke-width="28"/><path d="' + d + '" stroke="var(--dec)" stroke-width="21"/><path d="' + d + '" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-dasharray="9 9"/></svg>' + s + '<div style="position:absolute;inset:0 0 auto;height:60px;background:var(--a)"></div>' + cab + pe;
  }
  function vinil(j) {
    return cab + '<div class="gira" style="position:absolute;left:96px;top:158px;width:208px;height:208px;border-radius:50%;background:conic-gradient(#0000,rgb(255 255 255/.22) 9%,#0000 20% 50%,rgb(255 255 255/.22) 60%,#0000 70%),repeating-radial-gradient(#111113 0 4px,#1e1e22 4px 5px)"><div style="position:absolute;inset:60px;border-radius:50%;overflow:hidden;border:5px solid ' + JOGOS[j][1] + '">' + arte(j) + '</div><i style="position:absolute;inset:0;margin:auto;width:12px;height:12px;border-radius:50%;background:#e8e8e8"></i></div>' +
      caixa(j, 'left:20px;top:162px;width:172px;height:200px;border-radius:6px;box-shadow:0 12px 26px rgb(0 0 0/.55)') +
      '<svg style="position:absolute;left:222px;top:136px" width="74" height="176" fill="none" stroke="#cfd3d8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="54" cy="18" r="13" fill="#3a3d42"/><path d="M54 18 52 104 34 142"/><path d="M34 142l-5 13" stroke="#2a2c30" stroke-width="12"/></svg>' + nome(j) + pe;
  }
  function bits(j) {
    var l = JOGOS.map(function (g, i) {
      return '<div style="padding:9px 12px;font-size:22px;' + (i === j ? 'background:var(--ink);color:var(--a)' : '') + '">' + (i === j ? '&gt; ' : '&nbsp; ') + g[0] + '</div>';
    }).join('');
    return '<div style="position:absolute;inset:0;background:radial-gradient(color-mix(in srgb,var(--ink) 20%,#0000) 1px,#0000 1.5px) 0 0/12px 12px"></div>' + cab.replace('15px', '20px') +
      caixa(j, 'left:62px;top:82px;width:180px;height:180px;border:4px solid var(--ink);filter:grayscale(1) sepia(1) hue-rotate(38deg) contrast(1.15)') +
      '<div style="position:absolute;left:22px;right:22px;top:290px;border:4px solid var(--ink);background:var(--a);padding:4px">' + l + '</div>' + pe;
  }
  function fita(j) {
    function uma(i, topo, esc, op) {
      var rolo = function (x) { return '<g transform="translate(' + x + ' 34)"><circle r="19" fill="#f1f1ee"/><g class="' + (op === 1 ? 'gira' : '') + '"><circle r="13" fill="#17171a"/><path d="M0-14v6M0 14V8M-12-7l5 3M12 7 7 4M-12 7l5-3M12-7 7-4" stroke="#f1f1ee" stroke-width="3.4"/></g></g>'; };
      return '<div style="position:absolute;left:18px;top:' + topo + 'px;width:268px;height:172px;border-radius:12px;background:linear-gradient(#46464b,#26262a 45%,#151517);transform:scale(' + esc + ');opacity:' + op + ';box-shadow:0 12px 22px rgb(0 0 0/.35);color:#211e1a">' +
        '<div style="position:absolute;left:16px;right:16px;top:12px;height:124px;border-radius:6px;overflow:hidden;background:#fbf6e9"><b style="display:block;padding:4px 10px;font-size:17px">' + JOGOS[(i + 5) % 5][0] + '</b><div style="height:88px;position:relative">' + arte(i) + '<svg style="position:absolute;left:41px;top:12px" width="154" height="68"><rect width="154" height="64" y="2" rx="32" fill="#17171a"/><rect x="54" y="18" width="46" height="32" fill="#3a3029"/>' + rolo(32) + rolo(122) + '</svg></div></div>' +
        '<div style="position:absolute;left:62px;right:62px;bottom:0;height:28px;background:#3b3b40;clip-path:polygon(6% 0,94% 0,100% 100%,0 100%)"></div></div>';
    }
    return uma(j - 1, -8, .84, .65) + uma(j + 1, 356, .84, .65) + uma(j, 174, 1, 1) + '<div style="position:absolute;inset:0 0 auto;height:58px;background:var(--a)"></div>' + cab + '<div style="position:absolute;inset:486px 0 0;background:var(--b)"></div>' + nome(j) + pe;
  }
  function aquario(j) {
    var b = [[152, 162, 160, 0], [84, 360, 108, 1], [220, 360, 108, 2], [84, 496, 100, 3], [220, 496, 100, 4]];
    var s = b.map(function (p, i) {
      return '<div style="position:absolute;left:' + (p[0] - p[2] / 2) + 'px;top:' + (p[1] - p[2] / 2) + 'px;width:' + p[2] + 'px;height:' + p[2] + 'px;animation:boia ' + (5 + i % 3) + 's ease-in-out infinite"><div style="position:absolute;inset:4px;border-radius:50%;overflow:hidden">' + arte(j + i) + '</div><div style="position:absolute;inset:0;border-radius:50%;background:linear-gradient(rgb(255 255 255/.6),#0000) 50% 9%/52% 26% no-repeat,radial-gradient(closest-side,#0000 66%,rgb(127 224 255/.45) 90%,rgb(255 255 255/.85))"></div></div>';
    }).join('');
    return '<div style="position:absolute;inset:0;background:linear-gradient(105deg,#0000 12%,rgb(79 179 224/.25) 18% 26%,#0000 32% 48%,rgb(79 179 224/.18) 54% 60%,#0000 66%)"></div>' + s + '<b style="position:absolute;top:256px;left:0;right:0;text-align:center;font-size:17px">' + JOGOS[j][0] + '</b>' + cab + pe;
  }
  function computador(j) {
    var r = 'box-shadow:inset 2px 2px #fff,inset -2px -2px rgb(0 0 0/.5);';
    var icone = function (i, x, y) { return caixa(i, 'left:' + (x + 17) + 'px;top:' + y + 'px;width:54px;height:54px;border:2px solid #d0cdc6') + '<span style="position:absolute;left:' + x + 'px;top:' + (y + 60) + 'px;width:88px;text-align:center;font-size:14px">' + JOGOS[(i + 5) % 5][0] + '</span>'; };
    var pasta = function (n, c, x) { return '<svg style="position:absolute;left:' + (x + 15) + 'px;top:252px" width="58" height="48"><path d="M0 0h26v8h32v40H0z" fill="#be9731"/><path d="M0 14h58v34H0z" fill="#f6ce5c"/><path d="M33 29h19v12H33z" fill="' + c + '"/></svg><span style="position:absolute;left:' + x + 'px;top:306px;width:88px;text-align:center;font-size:14px">' + n + '</span>'; };
    return '<div style="position:absolute;inset:0;background:radial-gradient(rgb(255 255 255/.09) 1px,#0000 1.5px) 0 0/8px 8px"></div>' + cab +
      '<div style="position:absolute;left:12px;right:12px;top:72px;height:158px;background:#d0cdc6;color:#121212;padding:4px;' + r + '"><b style="display:block;background:#1C3C8C;color:#fff;padding:6px 9px;font-size:16px">Continuar jogando</b>' + caixa(j, 'left:14px;top:46px;width:98px;height:98px;border:2px solid #777') + '<div style="position:absolute;left:126px;top:50px;font-size:21px;font-weight:700">' + JOGOS[j][0] + '<small style="display:block;font-weight:400;font-size:15px;margin-top:8px">Jogado ontem</small></div></div>' +
      pasta('Portáteis', '#E0567A', 8) + pasta('De mesa', '#1F8A70', 108) + pasta('Discos', '#5B3FD0', 208) +
      icone(j + 1, 8, 350) + icone(j + 2, 108, 350) + icone(j + 3, 208, 350) + icone(j + 4, 8, 456) + pe.replace('class="pe"', 'class="pe" style="background:#d0cdc6;' + r + '--acc:#1C3C8C"');
  }
  var TELAS = [retronexo, televisao, mapa, vinil, bits, fita, aquario, computador];

  var tema = 0, jogo = 0, tela = $('#tela'), raiz = document.documentElement;
  function luz(h) {
    return [1, 3, 5].reduce(function (t, i, k) { var c = parseInt(h.substr(i, 2), 16) / 255; c = c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); return t + c * [.2126, .7152, .0722][k]; }, 0);
  }
  function vestir() {
    var t = TEMAS[tema];
    ['--a', '--b', '--ink', '--acc', '--dec', '--disp'].forEach(function (v, i) { raiz.style.setProperty(v, t[i + 1]); });
    raiz.style.setProperty('--on', luz(t[4]) > .3 ? '#04161c' : '#ffffff');
    raiz.toggleAttribute('data-claro', luz(t[1]) > .4);
    var barra = $('meta[name=theme-color]');
    if (barra) barra.content = t[1];
    if (tela) {
      tela.innerHTML = TELAS[tema](jogo);
      $('#tema').textContent = t[0];
      $('#anuncio').textContent = 'Tema ' + t[0] + ', jogo ' + JOGOS[jogo][0];
    }
  }
  try { tema = Math.min(TEMAS.length - 1, Math.max(0, parseInt(localStorage.getItem('retronexo-tema'), 10) || 0)); } catch (e) { /* sem memória no navegador */ }
  vestir();

  function mover(lado) {
    if (lado === 'direita') tema = (tema + 1) % TEMAS.length;
    else if (lado === 'esquerda') tema = (tema + TEMAS.length - 1) % TEMAS.length;
    else if (lado === 'baixo') jogo = (jogo + 1) % 5;
    else jogo = (jogo + 4) % 5;
    vestir();
    try { localStorage.setItem('retronexo-tema', tema); } catch (e) { /* idem */ }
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
