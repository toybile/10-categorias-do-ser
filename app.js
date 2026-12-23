/* =====================================================
   10 Categorias do Ser (Aristóteles) — Interatividade & Motion
   ===================================================== */

(function () {
  'use strict';

  var CATEGORIES = [
    {
      id: '01',
      title: 'Substância',
      terms: 'οὐσία (ousía) · substantia',
      group: 'INTRÍNSECO AO SUJEITO · 01',
      def: 'O ente que existe em si mesmo (in se) e serve de sujeito último para todos os acidentes. Na primeira acepção (substância primeira), designa o indivíduo concreto.',
      deriv: 'Predicado que pertence ao sujeito segundo sua própria essência — base ontológica de todas as demais nove categorias (Tomás de Aquino, In Metaph. V, lect. 9, n. 891).',
      examples: 'Ex.: este homem, este cavalo; (substância segunda: homem, animal).',
      note: 'Não se predica de outro sujeito nem existe em outro como acidente. A condição de existir em si é necessária para a substância primeira; os acidentes dependem dela para existir.'
    },
    {
      id: '02',
      title: 'Quantidade',
      terms: 'ποσόν (posón) · quantitas',
      group: 'INTRÍNSECO · NO SUJEITO (MATÉRIA) · 02',
      def: 'Acidente intrínseco que estende o sujeito em partes integrantes, tornando-o divisível e mensurável (contínua ou discreta).',
      deriv: 'Acidente que inere absolutamente no sujeito enquanto consequente à matéria (In Metaph. V, lect. 9, n. 892).',
      examples: 'Ex.: 1,80 m (contínua); 3 unidades, discurso (discreta).',
      note: 'Diferentemente da Qualidade (que altera o modo de ser sem necessariamente redimensionar o ente), a Quantidade diz respeito à extensão e à ordem das partes materiais em si mesmas.'
    },
    {
      id: '03',
      title: 'Qualidade',
      terms: 'ποιόν (poión) · qualitas',
      group: 'INTRÍNSECO · NO SUJEITO (FORMA) · 03',
      def: 'Acidente intrínseco que determina e especifica o modo de ser do sujeito (hábitos, disposições, potências, qualidades sensíveis e figura).',
      deriv: 'Acidente que inere absolutamente no sujeito enquanto consequente à forma (In Metaph. V, lect. 9, n. 892).',
      examples: 'Ex.: branco, sábio, gramático, quente, triangular.',
      note: 'Inclui hábitos e disposições estáveis ou passageiras (ἕξις / διάθεσις) — como saúde, ciência ou ficar corado — que não se confundem com a décima categoria, Estado (ἔχειν / habitus).'
    },
    {
      id: '04',
      title: 'Relação',
      terms: 'πρός τι (prós ti) · relatio (ad aliud)',
      group: 'PONTE · EM ORDEM A OUTRO · 04',
      def: 'Acidente cujo ser próprio consiste inteiramente em referir-se a outro termo (ad aliud). Exige três elementos: sujeito (○), fundamento e termo (●).',
      deriv: 'Funciona como ponte: inere no sujeito, mas sua razão própria não se fecha nele — aponta necessariamente para algo externo (In Metaph. V, lect. 9, n. 892).',
      examples: 'Ex.: pai de, filho de, maior que, duplo, semelhante.',
      note: 'A relação real pressupõe um fundamento intrínseco em ○ (ex.: mesma cor → semelhança; geração → paternidade) e a existência de um termo correlato ●. Por isso distingue-se tanto das categorias absolutas (02–03) quanto das puramente extrínsecas (05–10).'
    },
    {
      id: '05',
      title: 'Ação',
      terms: 'ποιεῖν (poieîn) · actio',
      group: 'EXTRÍNSECO · PAR CAUSALIDADE · 05',
      def: 'Predicação tomada do sujeito enquanto princípio ativo de uma operação ou movimento que atinge algo extrínseco (●).',
      deriv: 'Primeira das determinações tomadas de algo extrínseco ao sujeito segundo a ordem de causa agente (In Metaph. V, lect. 9, n. 892).',
      examples: 'Ex.: cortar, queimar, empurrar, ensinar.',
      note: 'No par causalidade, Ação e Paixão descrevem o mesmo movimento sob duas perspectivas inversas: a partir do agente (○ → ●) e a partir do paciente (○ ← ●).'
    },
    {
      id: '06',
      title: 'Paixão',
      terms: 'πάσχειν (páschein) · passio',
      group: 'EXTRÍNSECO · PAR CAUSALIDADE · 06',
      def: 'Predicação tomada do sujeito enquanto termo receptor de uma ação ou movimento proveniente de algo extrínseco (●).',
      deriv: 'Determinação extrínseca correlata à Ação: o sujeito é denominado passivamente pelo efeito recebido de um agente externo.',
      examples: 'Ex.: ser cortado, ser queimado, ser empurrado.',
      note: 'Na lógica aristotélica, “paixão” não significa apenas emoção psicológica; designa tecnicamente a recepção de qualquer causalidade eficiente externa sobre o sujeito.'
    },
    {
      id: '07',
      title: 'Quando',
      terms: 'ποτέ (poté) · quando',
      group: 'EXTRÍNSECO · MEDIDA TEMPORAL · 07',
      def: 'Predicação segundo a medida extrínseca do tempo em que o sujeito ou sua ação se situam.',
      deriv: 'Medida extrínseca tomada do fluxo temporal (o número do movimento segundo o antes e o depois) — In Metaph. V, lect. 9, n. 892.',
      examples: 'Ex.: ontem, no ano passado, ao meio-dia.',
      note: 'O retângulo externo é igual ao de Onde por ambos serem medidas extrínsecas contínuas; o que os distingue é a natureza interna da medida: sucessão/fluxo (Quando) vs. contenção fixa (Onde).'
    },
    {
      id: '08',
      title: 'Onde',
      terms: 'πού (poú) · ubi',
      group: 'EXTRÍNSECO · MEDIDA ESPACIAL · 08',
      def: 'Predicação segundo a medida extrínseca do lugar (espaço) que contém o sujeito.',
      deriv: 'Medida extrínseca tomada do lugar imóvel imediatamente circundante, sem incluir a ordem interna das partes do corpo.',
      examples: 'Ex.: no Liceu, na praça, em casa.',
      note: 'Diferencia-se de Postura (09): Onde responde apenas “em que lugar?” (localização global de ○), enquanto Postura especifica “de que modo as partes de ○ estão dispostas nesse lugar?”.'
    },
    {
      id: '09',
      title: 'Postura',
      terms: 'κεῖσθαι (keîsthai) · situs',
      group: 'EXTRÍNSECO · INDEPENDENTE · 09',
      def: 'Ordem e disposição relativa das partes do sujeito umas em relação às outras dentro de um mesmo lugar.',
      deriv: 'Acrescenta ao Onde (08) a organização espacial interna das partes integrantes do corpo situado (In Metaph. V, lect. 9, n. 892).',
      examples: 'Ex.: sentado, deitado, de pé, inclinado.',
      note: 'Permanece independente no esquema: não forma par simétrico com Estado (10), pois trata da relação espacial entre as próprias partes de ○, não de um corpo externo portado.'
    },
    {
      id: '10',
      title: 'Estado (Posse / Porte)',
      terms: 'ἔχειν (échein) · habitus',
      group: 'EXTRÍNSECO · INDEPENDENTE · 10',
      def: 'Predicação tomada de algo extrínseco (●) imediatamente adjacente ao sujeito (○), que o sujeito porta, veste ou tem acoplado ao corpo.',
      deriv: 'Determinação extrínseca de adjacência sem fusão substancial ou formal (In Metaph. V, lect. 9, n. 892; Aristóteles, Cat. 2a2–3).',
      examples: 'Ex.: estar calçado, estar armado, estar vestido.',
      note: 'Atenção à ambiguidade em português: “acidente temporário” interno (ex.: ficar febril ou corado) pertence à Qualidade (03), assim como o hábito estável (ἕξις). A 10ª categoria (ἔχειν) exige um elemento extrínseco ● portado junto a ○.'
    }
  ];

  var allowedThemes = ['quadriculado', 'obsidian', 'editorial', 'claro', 'esboco'];
  var allowedAnims = ['always', 'hover', 'paused'];

  function readParams() {
    var raw = (location.search ? location.search.slice(1) : '') + '&' + (location.hash ? location.hash.slice(1) : '');
    return new URLSearchParams(raw);
  }

  var params = readParams();
  var isStatic = params.get('static') === '1';

  /* ---------- THEME & ANIM CONTROLS ---------- */
  function setTheme(theme, persist) {
    if (allowedThemes.indexOf(theme) === -1) theme = 'quadriculado';
    document.documentElement.setAttribute('data-theme', theme);
    var btns = document.querySelectorAll('[data-set-theme]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-set-theme') === theme);
    }
    if (persist) {
      try { localStorage.setItem('cat-aristoteles-theme', theme); } catch (e) {}
    }
  }

  function setAnim(mode, persist) {
    if (allowedAnims.indexOf(mode) === -1) mode = 'always';
    document.documentElement.setAttribute('data-anim', mode);
    var btns = document.querySelectorAll('[data-set-anim]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-set-anim') === mode);
    }
    if (persist) {
      try { localStorage.setItem('cat-aristoteles-anim', mode); } catch (e) {}
    }
    if (mode === 'paused') {
      resetCanvasDynamics();
    }
  }

  function syncButtons() {
    setTheme(document.documentElement.getAttribute('data-theme') || 'quadriculado', false);
    setAnim(document.documentElement.getAttribute('data-anim') || 'always', false);
  }

  var themeButtons = document.querySelectorAll('[data-set-theme]');
  for (var i = 0; i < themeButtons.length; i++) {
    themeButtons[i].addEventListener('click', function () {
      setTheme(this.getAttribute('data-set-theme'), true);
    });
  }

  var animButtons = document.querySelectorAll('[data-set-anim]');
  for (var j = 0; j < animButtons.length; j++) {
    animButtons[j].addEventListener('click', function () {
      setAnim(this.getAttribute('data-set-anim'), true);
    });
  }

  window.addEventListener('hashchange', function () {
    var p = readParams();
    var t = p.get('theme');
    if (t) setTheme(t, false);
    var a = p.get('anim');
    if (a) setAnim(a, false);
    var m = p.get('modal');
    if (m) openModal(m);
  });

  syncButtons();

  /* ---------- FIT-TO-VIEWPORT (never scroll) ---------- */
  var fitStage = document.getElementById('fit-stage');
  function fitViewport() {
    if (isStatic || !fitStage) return;
    var scale = Math.min((window.innerWidth - 8) / 1920, (window.innerHeight - 8) / 1126);
    scale = Math.max(0.2, Math.min(scale, 1.5));
    fitStage.style.transform = 'scale(' + scale.toFixed(4) + ')';
  }
  fitViewport();
  window.addEventListener('resize', fitViewport);

  /* ---------- CARD INTERACTIONS (no cross-hover) ---------- */
  var hoveredCardId = null;

  var cards = document.querySelectorAll('.card[data-id]');
  for (var k = 0; k < cards.length; k++) {
    (function (card) {
      var id = card.getAttribute('data-id');

      card.addEventListener('mouseenter', function () {
        hoveredCardId = id;
      });

      card.addEventListener('mouseleave', function () {
        if (hoveredCardId === id) hoveredCardId = null;
      });

      card.addEventListener('click', function () {
        openModal(id);
      });

      card.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          openModal(id);
        }
      });
    })(cards[k]);
  }

  /* ---------- DETAIL MODAL ---------- */
  var modalBackdrop = document.getElementById('detail-modal');
  var modalBadge = document.getElementById('modal-badge');
  var modalTitle = document.getElementById('modal-title');
  var modalTerms = document.getElementById('modal-terms');
  var modalIconFrame = document.getElementById('modal-icon-frame');
  var modalGroupChip = document.getElementById('modal-group-chip');
  var modalDef = document.getElementById('modal-def');
  var modalDeriv = document.getElementById('modal-deriv');
  var modalExamples = document.getElementById('modal-examples');
  var modalNote = document.getElementById('modal-note');
  var modalClose = document.getElementById('modal-close');
  var modalPrev = document.getElementById('modal-prev');
  var modalNext = document.getElementById('modal-next');

  var currentModalIndex = -1;

  function cloneSvgWithUniqueIds(srcSvg) {
    var clone = srcSvg.cloneNode(true);
    var idMap = {};
    var withIds = clone.querySelectorAll('[id]');
    for (var idx = 0; idx < withIds.length; idx++) {
      var oldId = withIds[idx].getAttribute('id');
      var newId = 'modal-' + oldId;
      idMap[oldId] = newId;
      withIds[idx].setAttribute('id', newId);
    }
    var allEls = clone.querySelectorAll('*');
    for (var e = 0; e < allEls.length; e++) {
      var attrs = allEls[e].attributes;
      for (var a = 0; a < attrs.length; a++) {
        var val = attrs[a].value;
        if (val && val.indexOf('url(#') !== -1) {
          val = val.replace(/url\(#([^)]+)\)/g, function (match, idName) {
            return idMap[idName] ? 'url(#' + idMap[idName] + ')' : match;
          });
          attrs[a].value = val;
        }
      }
    }
    return clone;
  }

  function findIndexById(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return i;
    }
    return -1;
  }

  function openModal(id) {
    var idx = findIndexById(id);
    if (idx === -1) return;
    currentModalIndex = idx;
    var item = CATEGORIES[idx];

    modalBadge.textContent = item.id;
    modalTitle.textContent = item.title;
    modalTerms.textContent = item.terms;
    modalGroupChip.textContent = item.group;
    modalDef.textContent = item.def;
    modalDeriv.textContent = item.deriv;
    modalExamples.textContent = item.examples;
    modalNote.textContent = item.note;

    modalIconFrame.innerHTML = '';
    var srcSvg = document.querySelector('.card[data-id="' + item.id + '"] .cat-svg');
    if (srcSvg) {
      modalIconFrame.appendChild(cloneSvgWithUniqueIds(srcSvg));
    }

    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    modalClose.focus({ preventScroll: true });
  }

  function closeModal() {
    currentModalIndex = -1;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  function stepModal(delta) {
    if (currentModalIndex === -1) return;
    var nextIdx = (currentModalIndex + delta + CATEGORIES.length) % CATEGORIES.length;
    openModal(CATEGORIES[nextIdx].id);
  }

  modalClose.addEventListener('click', closeModal);
  modalPrev.addEventListener('click', function () { stepModal(-1); });
  modalNext.addEventListener('click', function () { stepModal(1); });

  modalBackdrop.addEventListener('click', function (ev) {
    if (ev.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', function (ev) {
    if (!modalBackdrop.classList.contains('open')) return;
    if (ev.key === 'Escape') closeModal();
    else if (ev.key === 'ArrowLeft') stepModal(-1);
    else if (ev.key === 'ArrowRight') stepModal(1);
  });

  /* ---------- rAF ANIMATIONS FOR 05 AÇÃO, 06 PAIXÃO & 09 POSTURA ---------- */
  function quadBezier(t, p0, p1, p2) {
    var inv = 1 - t;
    return {
      x: inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x,
      y: inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y
    };
  }

  function smoothstep(a, b, x) {
    var v = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return v * v * (3 - 2 * v);
  }

  function updateActionSvg(svg, phase, active) {
    if (!svg) return;
    var dot = svg.querySelector('.act-impulse');
    var target = svg.querySelector('.act-target');
    var arc = svg.querySelector('.act-arc');
    if (!active) {
      if (dot) dot.setAttribute('opacity', '0');
      if (target) target.setAttribute('cx', '132');
      if (arc) { arc.setAttribute('opacity', '1'); arc.setAttribute('stroke-width', '1.6'); }
      return;
    }
    // Travel 0..0.72, impact/recoil 0.72..1.0
    var travelT = Math.min(1, phase / 0.72);
    var p = quadBezier(travelT, { x: 60, y: 50 }, { x: 88, y: 38 }, { x: 111, y: 50 });
    var dotOp = phase < 0.72 ? (phase < 0.08 ? phase / 0.08 : 1) : Math.max(0, 1 - (phase - 0.72) / 0.10);
    if (dot) {
      dot.setAttribute('cx', p.x.toFixed(2));
      dot.setAttribute('cy', p.y.toFixed(2));
      dot.setAttribute('opacity', dotOp.toFixed(2));
    }
    var recoil = 0;
    var arcBoost = 0;
    if (phase >= 0.70 && phase <= 0.96) {
      var u = (phase - 0.70) / 0.26;
      recoil = Math.sin(u * Math.PI) * 3.4;
      arcBoost = Math.sin(u * Math.PI);
    }
    if (target) target.setAttribute('cx', (132 + recoil).toFixed(2));
    if (arc) {
      arc.setAttribute('stroke-width', (1.6 + arcBoost * 1.4).toFixed(2));
      arc.setAttribute('opacity', (0.55 + arcBoost * 0.45).toFixed(2));
    }
  }

  function updatePassionSvg(svg, phase, active) {
    if (!svg) return;
    var dot = svg.querySelector('.pas-impulse');
    var target = svg.querySelector('.pas-target');
    var arc = svg.querySelector('.pas-arc');
    if (!active) {
      if (dot) dot.setAttribute('opacity', '0');
      if (target) target.setAttribute('cx', '38');
      if (arc) { arc.setAttribute('opacity', '1'); arc.setAttribute('stroke-width', '1.6'); }
      return;
    }
    var travelT = Math.min(1, phase / 0.72);
    var p = quadBezier(travelT, { x: 113, y: 50 }, { x: 88, y: 38 }, { x: 62, y: 50 });
    var dotOp = phase < 0.72 ? (phase < 0.08 ? phase / 0.08 : 1) : Math.max(0, 1 - (phase - 0.72) / 0.10);
    if (dot) {
      dot.setAttribute('cx', p.x.toFixed(2));
      dot.setAttribute('cy', p.y.toFixed(2));
      dot.setAttribute('opacity', dotOp.toFixed(2));
    }
    var recoil = 0;
    var arcBoost = 0;
    if (phase >= 0.70 && phase <= 0.96) {
      var u = (phase - 0.70) / 0.26;
      recoil = Math.sin(u * Math.PI) * 2.8;
      arcBoost = Math.sin(u * Math.PI);
    }
    if (target) target.setAttribute('cx', (38 - recoil).toFixed(2));
    if (arc) {
      arc.setAttribute('stroke-width', (1.6 + arcBoost * 1.4).toFixed(2));
      arc.setAttribute('opacity', (0.55 + arcBoost * 0.45).toFixed(2));
    }
  }

  function updatePostureSvg(svg, elapsed, active) {
    if (!svg) return;
    var d1 = svg.querySelector('.pos-dot-1');
    var d2 = svg.querySelector('.pos-dot-2');
    var d3 = svg.querySelector('.pos-dot-3');
    var top1 = svg.querySelector('.pos-arc-top-1');
    var bot1 = svg.querySelector('.pos-arc-bot-1');
    var top2 = svg.querySelector('.pos-arc-top-2');
    var bot2 = svg.querySelector('.pos-arc-bot-2');

    var y1 = 57, y2 = 57, y3 = 57;
    if (active) {
      // Smoothly cycle among 3 poses: horizontal [57,57,57], arched [62,50,62], tilted [63,57,51]
      var cycle = (elapsed / 6.0) % 3;
      var poses = [
        [57, 57, 57],
        [62, 49, 62],
        [63, 57, 51]
      ];
      var i0 = Math.floor(cycle);
      var i1 = (i0 + 1) % 3;
      var f = cycle - i0;
      var w = smoothstep(0.18, 0.82, f);
      y1 = poses[i0][0] + (poses[i1][0] - poses[i0][0]) * w;
      y2 = poses[i0][1] + (poses[i1][1] - poses[i0][1]) * w;
      y3 = poses[i0][2] + (poses[i1][2] - poses[i0][2]) * w;
    }

    if (d1) d1.setAttribute('cy', y1.toFixed(2));
    if (d2) d2.setAttribute('cy', y2.toFixed(2));
    if (d3) d3.setAttribute('cy', y3.toFixed(2));

    var m12y = (y1 + y2) / 2;
    var m23y = (y2 + y3) / 2;

    if (top1) top1.setAttribute('d', 'M 41 ' + (y1 - 8).toFixed(2) + ' Q 62 ' + (m12y - 25).toFixed(2) + ' 83 ' + (y2 - 8).toFixed(2));
    if (bot1) bot1.setAttribute('d', 'M 41 ' + (y1 + 8).toFixed(2) + ' Q 62 ' + (m12y + 23).toFixed(2) + ' 83 ' + (y2 + 8).toFixed(2));
    if (top2) top2.setAttribute('d', 'M 83 ' + (y2 - 8).toFixed(2) + ' Q 104 ' + (m23y - 23).toFixed(2) + ' 125 ' + (y3 - 8).toFixed(2));
    if (bot2) bot2.setAttribute('d', 'M 83 ' + (y2 + 8).toFixed(2) + ' Q 104 ' + (m23y + 25).toFixed(2) + ' 125 ' + (y3 + 8).toFixed(2));
  }

  function resetCanvasDynamics() {
    updateActionSvg(document.querySelector('.card[data-id="05"] .svg-05'), 0, false);
    updatePassionSvg(document.querySelector('.card[data-id="06"] .svg-06'), 0, false);
    updatePostureSvg(document.querySelector('.card[data-id="09"] .svg-09'), 0, false);
  }

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var startTime = performance.now();

  function tick(now) {
    var elapsed = (now - startTime) / 1000;
    var animMode = document.documentElement.getAttribute('data-anim') || 'always';
    var running = !isStatic && !prefersReduced && animMode !== 'paused';

    var active05 = running && (animMode === 'always' || hoveredCardId === '05');
    var active06 = running && (animMode === 'always' || hoveredCardId === '06');
    var active09 = running && (animMode === 'always' || hoveredCardId === '09');

    var phase05 = (elapsed / 2.2) % 1;
    var phase06 = ((elapsed + 1.1) / 2.2) % 1;

    updateActionSvg(document.querySelector('.card[data-id="05"] .svg-05'), phase05, active05);
    updatePassionSvg(document.querySelector('.card[data-id="06"] .svg-06'), phase06, active06);
    updatePostureSvg(document.querySelector('.card[data-id="09"] .svg-09'), elapsed, active09);

    if (modalBackdrop.classList.contains('open')) {
      var modalSvg = modalIconFrame.querySelector('svg');
      if (modalSvg) {
        if (modalSvg.classList.contains('svg-05')) updateActionSvg(modalSvg, phase05, running);
        else if (modalSvg.classList.contains('svg-06')) updatePassionSvg(modalSvg, phase06, running);
        else if (modalSvg.classList.contains('svg-09')) updatePostureSvg(modalSvg, elapsed, running);
      }
    }

    requestAnimationFrame(tick);
  }

  if (isStatic) {
    resetCanvasDynamics();
  } else {
    var initialModal = params.get('modal');
    if (initialModal) {
      openModal(initialModal);
    }
    requestAnimationFrame(tick);
  }
})();
