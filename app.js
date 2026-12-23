/* =====================================================
   10 Categorias do Ser (Aristóteles)
   Single-source SVG registry, 3 layouts, 5 themes & rAF
   ===================================================== */

(function () {
  'use strict';

  var CATEGORIES = [
    {
      id: '01',
      title: 'Substância',
      terms: 'οὐσία (ousía) · substantia',
      group: '01 · INTRÍNSECO · ESSÊNCIA',
      caption: 'sujeito (○) em si',
      def: 'O ente que existe em si mesmo (in se) e serve de sujeito último para todos os acidentes. Na primeira acepção (substância primeira), designa o indivíduo concreto.',
      deriv: 'Predicado que pertence ao sujeito segundo sua própria essência — base ontológica de todas as demais nove categorias (Tomás de Aquino, In Metaph. V, lect. 9, n. 891).',
      examples: 'este homem, este cavalo · (substância segunda: homem, animal)',
      note: 'Não se predica de outro sujeito nem existe em outro como acidente. A condição de existir em si é necessária para a substância primeira; os acidentes dependem dela para existir.'
    },
    {
      id: '02',
      title: 'Quantidade',
      terms: 'ποσόν (posón) · quantitas',
      group: '02 · INTRÍNSECO · MATÉRIA',
      caption: 'medida interna em ○',
      def: 'Acidente intrínseco que estende o sujeito em partes integrantes, tornando-o divisível e mensurável (contínua ou discreta).',
      deriv: 'Acidente que inere absolutamente no sujeito enquanto consequente à matéria (In Metaph. V, lect. 9, n. 892).',
      examples: '1,80 m (contínua) · 3 unidades, discurso (discreta)',
      note: 'Diferentemente da Qualidade (que altera o modo de ser sem necessariamente redimensionar o ente), a Quantidade diz respeito à extensão e à ordem das partes materiais em si mesmas.'
    },
    {
      id: '03',
      title: 'Qualidade',
      terms: 'ποιόν (poión) · qualitas',
      group: '03 · INTRÍNSECO · FORMA',
      caption: 'determinação formal em ○',
      def: 'Acidente intrínseco que determina e especifica o modo de ser do sujeito (hábitos, disposições, potências, qualidades sensíveis e figura).',
      deriv: 'Acidente que inere absolutamente no sujeito enquanto consequente à forma (In Metaph. V, lect. 9, n. 892).',
      examples: 'branco, sábio, gramático, quente, triangular',
      note: 'Inclui hábitos e disposições estáveis ou passageiras (ἕξις / διάθεσις) — como saúde, ciência ou ficar corado — que não se confundem com a décima categoria, Estado (ἔχειν / habitus).'
    },
    {
      id: '04',
      title: 'Relação',
      terms: 'πρός τι (prós ti) · relatio (ad aliud)',
      group: '04 · PONTE · EM ORDEM A OUTRO',
      caption: 'Sujeito (○) + Fundamento → Termo (●)',
      def: 'Acidente cujo ser próprio consiste inteiramente em referir-se a outro termo (ad aliud). Exige três elementos: sujeito (○), fundamento e termo (●).',
      deriv: 'Funciona como ponte: inere no sujeito, mas sua razão própria não se fecha nele — aponta necessariamente para algo externo (In Metaph. V, lect. 9, n. 892).',
      examples: 'pai de, filho de, maior que, duplo, semelhante',
      note: 'A relação real pressupõe um fundamento intrínseco em ○ (ex.: mesma cor → semelhança; geração → paternidade) e a existência de um termo correlato ●. Distingue-se tanto das absolutas (02–03) quanto das puramente extrínsecas (05–10).'
    },
    {
      id: '05',
      title: 'Ação',
      terms: 'ποιεῖν (poieîn) · actio',
      group: '05 · EXTRÍNSECO · PAR CAUSALIDADE',
      caption: '○ age sobre ●',
      def: 'Predicação tomada do sujeito enquanto princípio ativo de uma operação ou movimento que atinge algo extrínseco (●).',
      deriv: 'Primeira das determinações tomadas de algo extrínseco ao sujeito segundo a ordem de causa agente (In Metaph. V, lect. 9, n. 892).',
      examples: 'cortar, queimar, empurrar, ensinar',
      note: 'No par causalidade, Ação e Paixão descrevem o mesmo movimento sob duas perspectivas inversas: a partir do agente (○ → ●) e a partir do paciente (○ ← ●).'
    },
    {
      id: '06',
      title: 'Paixão',
      terms: 'πάσχειν (páschein) · passio',
      group: '06 · EXTRÍNSECO · PAR CAUSALIDADE',
      caption: '○ recebe de ●',
      def: 'Predicação tomada do sujeito enquanto termo receptor de uma ação ou movimento proveniente de algo extrínseco (●).',
      deriv: 'Determinação extrínseca correlata à Ação: o sujeito é denominado passivamente pelo efeito recebido de um agente externo.',
      examples: 'ser cortado, ser queimado, ser empurrado',
      note: 'Na lógica aristotélica, “paixão” não significa apenas emoção psicológica; designa tecnicamente a recepção de qualquer causalidade eficiente externa sobre o sujeito.'
    },
    {
      id: '07',
      title: 'Quando',
      terms: 'ποτέ (poté) · quando',
      group: '07 · EXTRÍNSECO · MEDIDA TEMPORAL',
      caption: 'fluxo no tempo (→)',
      def: 'Predicação segundo a medida extrínseca do tempo em que o sujeito ou sua ação se situam.',
      deriv: 'Medida extrínseca tomada do fluxo temporal (o número do movimento segundo o antes e o depois) — In Metaph. V, lect. 9, n. 892.',
      examples: 'ontem, no ano passado, ao meio-dia',
      note: 'O retângulo externo é igual ao de Onde por ambos serem medidas extrínsecas contínuas; o que os distingue é a natureza interna da medida: sucessão/fluxo (Quando) vs. contenção fixa (Onde).'
    },
    {
      id: '08',
      title: 'Onde',
      terms: 'πού (poú) · ubi',
      group: '08 · EXTRÍNSECO · MEDIDA ESPACIAL',
      caption: 'lugar fixo (espaço)',
      def: 'Predicação segundo a medida extrínseca do lugar (espaço) que contém o sujeito.',
      deriv: 'Medida extrínseca tomada do lugar imóvel imediatamente circundante, sem incluir a ordem interna das partes do corpo.',
      examples: 'no Liceu, na praça, em casa',
      note: 'Diferencia-se de Postura (09): Onde responde apenas “em que lugar?” (localização global de ○), enquanto Postura especifica “de que modo as partes de ○ estão dispostas nesse lugar?”.'
    },
    {
      id: '09',
      title: 'Postura',
      terms: 'κεῖσθαι (keîsthai) · situs',
      group: '09 · EXTRÍNSECO · INDEPENDENTE',
      caption: 'ordem das partes ○-○-○',
      def: 'Ordem e disposição relativa das partes do sujeito umas em relação às outras dentro de um mesmo lugar.',
      deriv: 'Acrescenta ao Onde (08) a organização espacial interna das partes integrantes do corpo situado (In Metaph. V, lect. 9, n. 892).',
      examples: 'sentado, deitado, de pé, inclinado',
      note: 'Permanece independente no esquema: não forma par simétrico com Estado (10), pois trata da relação espacial entre as próprias partes de ○, não de um corpo externo portado.'
    },
    {
      id: '10',
      title: 'Estado (Posse / Porte)',
      terms: 'ἔχειν (échein) · habitus',
      group: '10 · EXTRÍNSECO · INDEPENDENTE',
      caption: '● adjacente a ○ (sem fusão)',
      def: 'Predicação tomada de algo extrínseco (●) imediatamente adjacente ao sujeito (○), que o sujeito porta, veste ou tem acoplado ao corpo.',
      deriv: 'Determinação extrínseca de adjacência sem fusão substancial ou formal (In Metaph. V, lect. 9, n. 892; Aristóteles, Cat. 2a2–3).',
      examples: 'estar calçado, estar armado, estar vestido',
      note: 'Atenção à ambiguidade em português: “acidente temporário” interno (ex.: ficar febril ou corado) pertence à Qualidade (03), assim como o hábito estável (ἕξις). A 10ª categoria (ἔχειν) exige um elemento extrínseco ● portado junto a ○.'
    }
  ];

  var THEME_LABELS = {
    quadriculado: 'Quadriculado',
    obsidian: 'Obsidian Dark',
    editorial: 'Editorial',
    claro: 'Claro',
    esboco: 'Esboço'
  };

  var ALLOWED_THEMES = ['quadriculado', 'obsidian', 'editorial', 'claro', 'esboco'];
  var ALLOWED_LAYOUTS = ['mapa', 'estudo', 'editorial', 'classico'];
  var ALLOWED_DENSITIES = ['resumo', 'completo'];
  var ALLOWED_ANIMS = ['hover', 'always', 'paused'];

  /* ---------- SINGLE-SOURCE SVG REGISTRY ---------- */
  function createCategorySvg(id, prefix, showMicro) {
    var microStyle = showMicro ? '' : ' style="display:none"';
    switch (id) {
      case '01':
        return '' +
          '<svg class="cat-svg svg-01" width="220" height="156" viewBox="52 4 156 146" aria-hidden="true">' +
            '<circle class="sub-ring" cx="130" cy="72" r="54" fill="none" stroke-width="1.5" stroke-dasharray="4 4"/>' +
            '<g class="sub-ticks">' +
              '<line x1="130" y1="10" x2="130" y2="26" stroke-width="1.6"/>' +
              '<line x1="130" y1="118" x2="130" y2="134" stroke-width="1.6"/>' +
              '<line x1="68" y1="72" x2="84" y2="72" stroke-width="1.6"/>' +
              '<line x1="176" y1="72" x2="192" y2="72" stroke-width="1.6"/>' +
            '</g>' +
            '<circle cx="130" cy="72" r="35" class="svg-subj" stroke-width="3.6"/>' +
            '<text x="130" y="76" text-anchor="middle" class="svg-mono-mid" font-size="11.5" font-weight="700">EM SI</text>' +
            '<text x="130" y="146" text-anchor="middle" class="svg-micro"' + microStyle + '>sujeito (○)</text>' +
          '</svg>';

      case '02': {
        var clipId = prefix + '-clip-qty';
        return '' +
          '<svg class="cat-svg svg-02" width="160" height="132" viewBox="26 16 124 120" aria-hidden="true">' +
            '<defs><clipPath id="' + clipId + '"><circle cx="80" cy="60" r="32"/></clipPath></defs>' +
            '<g class="qty-circle-unit">' +
              '<g clip-path="url(#' + clipId + ')">' +
                '<circle cx="80" cy="60" r="32" class="svg-subj-fill-only"/>' +
                '<g class="svg-grid-lines" stroke-width="1.15" stroke-dasharray="3 2">' +
                  '<line x1="64" y1="26" x2="64" y2="94"/><line x1="80" y1="26" x2="80" y2="94"/><line x1="96" y1="26" x2="96" y2="94"/>' +
                  '<line x1="46" y1="44" x2="114" y2="44"/><line x1="46" y1="60" x2="114" y2="60"/><line x1="46" y1="76" x2="114" y2="76"/>' +
                '</g>' +
              '</g>' +
              '<circle cx="80" cy="60" r="32" fill="none" class="svg-subj-stroke-only" stroke-width="3.2"/>' +
            '</g>' +
            '<g class="svg-ruler">' +
              '<line x1="48" y1="100" x2="48" y2="114" stroke-width="1.3"/>' +
              '<line x1="112" y1="100" x2="112" y2="114" stroke-width="1.3"/>' +
              '<line x1="50" y1="107" x2="110" y2="107" stroke-width="1.5"/>' +
              '<polyline points="55,103 49,107 55,111" fill="none" stroke-width="1.4" stroke-linejoin="round"/>' +
              '<polyline points="105,103 111,107 105,111" fill="none" stroke-width="1.4" stroke-linejoin="round"/>' +
              '<line x1="64" y1="104" x2="64" y2="110" stroke-width="1"/>' +
              '<line x1="80" y1="104" x2="80" y2="110" stroke-width="1"/>' +
              '<line x1="96" y1="104" x2="96" y2="110" stroke-width="1"/>' +
              '<line x1="122" y1="28" x2="136" y2="28" stroke-width="1.3"/>' +
              '<line x1="122" y1="92" x2="136" y2="92" stroke-width="1.3"/>' +
              '<line x1="129" y1="30" x2="129" y2="90" stroke-width="1.5"/>' +
              '<polyline points="125,35 129,29 133,35" fill="none" stroke-width="1.4" stroke-linejoin="round"/>' +
              '<polyline points="125,85 129,91 133,85" fill="none" stroke-width="1.4" stroke-linejoin="round"/>' +
            '</g>' +
            '<text x="80" y="131" text-anchor="middle" class="svg-micro"' + microStyle + '>medida interna</text>' +
          '</svg>';
      }

      case '03': {
        var qualClip = prefix + '-clip-qual';
        var lines = '';
        for (var x1 = -55; x1 <= 97; x1 += 8) {
          lines += '<line x1="' + x1 + '" y1="115" x2="' + (x1 + 90) + '" y2="25"/>';
        }
        return '' +
          '<svg class="cat-svg svg-03" width="160" height="132" viewBox="28 8 118 124" aria-hidden="true">' +
            '<defs><clipPath id="' + qualClip + '"><circle cx="87" cy="60" r="32"/></clipPath></defs>' +
            '<circle cx="87" cy="60" r="42" fill="none" class="svg-halo" stroke-width="1.3"/>' +
            '<circle cx="87" cy="60" r="32" class="svg-subj-fill-only"/>' +
            '<g clip-path="url(#' + qualClip + ')">' +
              '<g class="qual-hatch-wrap"><g class="qual-hatch-lines" stroke-width="1.8">' + lines + '</g></g>' +
            '</g>' +
            '<circle cx="87" cy="60" r="32" fill="none" class="svg-subj-stroke-only" stroke-width="3.2"/>' +
            '<text x="87" y="124" text-anchor="middle" class="svg-micro"' + microStyle + '>determinação em ○</text>' +
          '</svg>';
      }

      case '04':
        return '' +
          '<svg class="cat-svg svg-04" width="218" height="162" viewBox="16 8 212 162" aria-hidden="true">' +
            '<g class="rel-outer-arcs">' +
              '<path d="M 58 50 A 78 44 0 0 1 186 50" fill="none" stroke-width="1.6" stroke-dasharray="5 3"/>' +
              '<path d="M 58 122 A 78 44 0 0 0 186 122" fill="none" stroke-width="1.6" stroke-dasharray="5 3"/>' +
            '</g>' +
            '<path class="rel-arc rel-arc-1" d="M 96 66 A 28 28 0 0 1 96 106" fill="none" stroke-width="1.6"/>' +
            '<path class="rel-arc rel-arc-2" d="M 105 60 A 36 36 0 0 1 105 112" fill="none" stroke-width="1.3"/>' +
            '<path class="rel-arc rel-arc-1" d="M 148 66 A 28 28 0 0 0 148 106" fill="none" stroke-width="1.6"/>' +
            '<path class="rel-arc rel-arc-2" d="M 139 60 A 36 36 0 0 0 139 112" fill="none" stroke-width="1.3"/>' +
            '<line x1="87" y1="86" x2="157" y2="86" class="svg-accent-line" stroke-width="2.2"/>' +
            '<line x1="87" y1="86" x2="157" y2="86" class="rel-signal-line" stroke-width="2.6" stroke-dasharray="8 62" stroke-linecap="round"/>' +
            '<polyline points="148,80 158,86 148,92" fill="none" class="svg-accent-line" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<polyline points="96,80 86,86 96,92" fill="none" class="svg-accent-line" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<circle cx="58" cy="86" r="21" class="svg-subj" stroke-width="3.2"/>' +
            '<circle cx="186" cy="86" r="21" class="svg-ext"/>' +
            '<text x="122" y="21" text-anchor="middle" class="svg-mono-mid svg-micro" font-size="10" font-weight="700"' + microStyle + '>ordem a outro</text>' +
            '<text x="58" y="160" text-anchor="middle" class="svg-micro"' + microStyle + '>sujeito (○)</text>' +
            '<text x="122" y="160" text-anchor="middle" class="svg-mono-soft svg-micro" font-size="9.5"' + microStyle + '>vínculo</text>' +
            '<text x="186" y="160" text-anchor="middle" class="svg-micro"' + microStyle + '>termo (●)</text>' +
          '</svg>';

      case '05':
        return '' +
          '<svg class="cat-svg svg-05" width="156" height="106" viewBox="8 16 150 96" aria-hidden="true">' +
            '<path class="act-arc" d="M 116 32 A 28 28 0 0 0 116 80" fill="none" stroke-width="1.6" stroke-dasharray="3 2"/>' +
            '<path d="M 60 50 Q 88 38 111 50" fill="none" class="svg-accent-line" stroke-width="2.6" stroke-linecap="round"/>' +
            '<polyline points="103,42 113,51 101,55" fill="none" class="svg-accent-line" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<circle class="act-impulse impulse-dot" cx="60" cy="50" r="3.8" opacity="0"/>' +
            '<circle cx="38" cy="56" r="18" class="svg-subj" stroke-width="3.2"/>' +
            '<circle class="act-target svg-ext" cx="132" cy="56" r="14"/>' +
            '<text x="38" y="102" text-anchor="middle" class="svg-micro"' + microStyle + '>○ age</text>' +
            '<text x="132" y="102" text-anchor="middle" class="svg-micro"' + microStyle + '>sobre ●</text>' +
          '</svg>';

      case '06':
        return '' +
          '<svg class="cat-svg svg-06" width="156" height="106" viewBox="8 16 150 96" aria-hidden="true">' +
            '<path class="pas-arc" d="M 59 34 A 28 28 0 0 1 59 78" fill="none" stroke-width="1.6" stroke-dasharray="3 2"/>' +
            '<path d="M 113 50 Q 88 38 62 50" fill="none" class="svg-accent-line" stroke-width="2.6" stroke-linecap="round"/>' +
            '<polyline points="72,55 60,51 70,42" fill="none" class="svg-accent-line" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<circle class="pas-impulse impulse-dot" cx="113" cy="50" r="3.8" opacity="0"/>' +
            '<circle class="pas-target svg-subj" cx="38" cy="56" r="18" stroke-width="3.2"/>' +
            '<circle cx="132" cy="56" r="14" class="svg-ext"/>' +
            '<text x="38" y="102" text-anchor="middle" class="svg-micro"' + microStyle + '>○ recebe</text>' +
            '<text x="132" y="102" text-anchor="middle" class="svg-micro"' + microStyle + '>de ●</text>' +
          '</svg>';

      case '07': {
        var tClip = prefix + '-clip-tempo';
        return '' +
          '<svg class="cat-svg svg-07" width="152" height="106" viewBox="4 14 142 100" aria-hidden="true">' +
            '<defs><clipPath id="' + tClip + '"><rect x="17" y="25" width="100" height="60"/></clipPath></defs>' +
            '<rect x="16" y="24" width="102" height="62" class="svg-field-bg" stroke-width="2"/>' +
            '<g clip-path="url(#' + tClip + ')">' +
              '<g class="time-stream">' +
                '<g class="time-ticks" stroke-width="1">' +
                  '<line x1="-36" y1="77" x2="-36" y2="84"/><line x1="-12" y1="79" x2="-12" y2="84"/>' +
                  '<line x1="12" y1="77" x2="12" y2="84"/><line x1="36" y1="79" x2="36" y2="84"/>' +
                  '<line x1="60" y1="77" x2="60" y2="84"/><line x1="84" y1="79" x2="84" y2="84"/>' +
                  '<line x1="108" y1="77" x2="108" y2="84"/><line x1="132" y1="79" x2="132" y2="84"/>' +
                  '<line x1="156" y1="77" x2="156" y2="84"/>' +
                '</g>' +
                '<g class="time-waves" fill="none" stroke-width="1.35">' +
                  '<path d="M -48 39 Q -36 33 -24 39 T 0 39 T 24 39 T 48 39 T 72 39 T 96 39 T 120 39 T 144 39 T 168 39"/>' +
                  '<path d="M -48 55 Q -36 49 -24 55 T 0 55 T 24 55 T 48 55 T 72 55 T 96 55 T 120 55 T 144 55 T 168 55"/>' +
                  '<path d="M -48 70 Q -36 64 -24 70 T 0 70 T 24 70 T 48 70 T 72 70 T 96 70 T 120 70 T 144 70 T 168 70"/>' +
                '</g>' +
              '</g>' +
            '</g>' +
            '<g class="time-arrow">' +
              '<line x1="94" y1="32" x2="110" y2="32" class="svg-accent-line" stroke-width="1.5" stroke-linecap="round"/>' +
              '<polyline points="105,28 111,32 105,36" fill="none" class="svg-accent-line" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</g>' +
            '<g class="svg-corners" fill="none" stroke-width="1.5">' +
              '<polyline class="corner-tl" points="12,32 12,20 24,20"/>' +
              '<polyline class="corner-tr" points="110,20 122,20 122,32"/>' +
              '<polyline class="corner-bl" points="12,78 12,90 24,90"/>' +
              '<polyline class="corner-br" points="110,90 122,90 122,78"/>' +
            '</g>' +
            '<circle cx="67" cy="55" r="16" class="svg-subj" stroke-width="3"/>' +
            '<text x="67" y="108" text-anchor="middle" class="svg-micro svg-mono-soft" font-size="9.5"' + microStyle + '>fluxo no tempo (→)</text>' +
          '</svg>';
      }

      case '08': {
        var hPat = prefix + '-hatch-vert';
        return '' +
          '<svg class="cat-svg svg-08" width="152" height="106" viewBox="4 14 142 100" aria-hidden="true">' +
            '<defs><pattern id="' + hPat + '" width="7" height="7" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" class="svg-hatch-line" stroke-width="1"/></pattern></defs>' +
            '<rect x="16" y="24" width="102" height="62" class="svg-field-bg" stroke-width="2"/>' +
            '<rect x="16" y="24" width="102" height="62" fill="url(#' + hPat + ')" opacity="0.72"/>' +
            '<g class="space-cross" stroke-width="1" stroke-dasharray="2 2">' +
              '<line x1="67" y1="26" x2="67" y2="84"/><line x1="18" y1="55" x2="116" y2="55"/>' +
            '</g>' +
            '<g class="svg-corners" fill="none" stroke-width="1.5">' +
              '<polyline class="corner-tl" points="12,32 12,20 24,20"/>' +
              '<polyline class="corner-tr" points="110,20 122,20 122,32"/>' +
              '<polyline class="corner-bl" points="12,78 12,90 24,90"/>' +
              '<polyline class="corner-br" points="110,90 122,90 122,78"/>' +
            '</g>' +
            '<circle cx="67" cy="55" r="16" class="svg-subj" stroke-width="3"/>' +
            '<text x="67" y="108" text-anchor="middle" class="svg-micro svg-mono-soft" font-size="9.5"' + microStyle + '>lugar fixo (espaço)</text>' +
          '</svg>';
      }

      case '09':
        return '' +
          '<svg class="cat-svg svg-09" width="156" height="106" viewBox="10 10 146 102" aria-hidden="true">' +
            '<text x="83" y="20" text-anchor="middle" class="svg-micro"' + microStyle + '>sujeito</text>' +
            '<rect x="18" y="26" width="130" height="62" rx="4" class="svg-frame-bg" stroke-width="2"/>' +
            '<path class="pos-arc-top-1 svg-accent-line" d="M 41 49 Q 62 32 83 49" fill="none" stroke-width="1.65"/>' +
            '<path class="pos-arc-bot-2 svg-accent-line" d="M 83 65 Q 104 82 125 65" fill="none" stroke-width="1.65"/>' +
            '<path class="pos-arc-bot-1 svg-arc-soft" d="M 41 65 Q 62 80 83 65" fill="none" stroke-width="1.25" stroke-dasharray="3 2"/>' +
            '<path class="pos-arc-top-2 svg-arc-soft" d="M 83 49 Q 104 34 125 49" fill="none" stroke-width="1.25" stroke-dasharray="3 2"/>' +
            '<circle class="pos-dot-1 svg-subj" cx="41" cy="57" r="7.5" stroke-width="2.5"/>' +
            '<circle class="pos-dot-2 svg-subj" cx="83" cy="57" r="7.5" stroke-width="2.5"/>' +
            '<circle class="pos-dot-3 svg-subj" cx="125" cy="57" r="7.5" stroke-width="2.5"/>' +
            '<text x="83" y="106" text-anchor="middle" class="svg-micro svg-mono-soft" font-size="9.5"' + microStyle + '>ordem das partes ○-○-○</text>' +
          '</svg>';

      case '10':
        return '' +
          '<svg class="cat-svg svg-10" width="166" height="106" viewBox="0 14 166 96" aria-hidden="true">' +
            '<g class="est-shell-left">' +
              '<path d="M 67.5 27.1 A 31 31 0 0 0 67.5 80.9" fill="none" class="svg-ext-stroke" stroke-width="9" stroke-linecap="butt"/>' +
              '<circle cx="34" cy="54" r="4.5" class="svg-ext"/>' +
            '</g>' +
            '<g class="est-shell-right">' +
              '<path d="M 98.5 27.1 A 31 31 0 0 1 98.5 80.9" fill="none" class="svg-ext-stroke" stroke-width="9" stroke-linecap="butt"/>' +
              '<circle cx="132" cy="54" r="4.5" class="svg-ext"/>' +
            '</g>' +
            '<circle cx="83" cy="54" r="20" class="svg-subj" stroke-width="3.2"/>' +
            '<text x="83" y="104" text-anchor="middle" class="svg-micro svg-mono-soft" font-size="9.5"' + microStyle + '>● adjacente (sem fusão)</text>' +
          '</svg>';
    }
    return '';
  }

  /* Populate all inline SVG slots */
  var slots = document.querySelectorAll('.svg-slot[data-svg-id]');
  for (var s = 0; s < slots.length; s++) {
    var slot = slots[s];
    var sId = slot.getAttribute('data-svg-id');
    var sPrefix = slot.getAttribute('data-svg-prefix') || ('s' + s);
    var variant = slot.getAttribute('data-svg-variant') || '';
    var showMicro = variant.indexOf('mapa') === 0 || variant.indexOf('cl-') === 0;
    slot.innerHTML = createCategorySvg(sId, sPrefix, showMicro);
  }

  /* ---------- STATE & PARAMS ---------- */
  function readParams() {
    var raw = (location.search ? location.search.slice(1) : '') + '&' + (location.hash ? location.hash.slice(1) : '');
    return new URLSearchParams(raw);
  }

  var params = readParams();
  var isStatic = params.get('static') === '1';
  var selectedId = params.get('selected') || '01';
  if (!findById(selectedId)) selectedId = '01';

  var hoveredEl = null;

  function findById(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return CATEGORIES[i];
    }
    return null;
  }

  function findIndex(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return i;
    }
    return 0;
  }

  /* ---------- DROPDOWNS ---------- */
  var dropdowns = document.querySelectorAll('.dropdown');

  function closeAllDropdowns() {
    for (var i = 0; i < dropdowns.length; i++) {
      dropdowns[i].classList.remove('is-open');
      var trig = dropdowns[i].querySelector('.dropdown-trigger');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    }
  }

  for (var d = 0; d < dropdowns.length; d++) {
    (function (dd) {
      var trig = dd.querySelector('.dropdown-trigger');
      trig.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var wasOpen = dd.classList.contains('is-open');
        closeAllDropdowns();
        if (!wasOpen) {
          dd.classList.add('is-open');
          trig.setAttribute('aria-expanded', 'true');
        }
      });
    })(dropdowns[d]);
  }

  document.addEventListener('click', function () {
    closeAllDropdowns();
  });

  /* ---------- SETTERS ---------- */
  var root = document.documentElement;
  var labelTheme = document.getElementById('label-theme');
  var labelAnim = document.getElementById('label-anim');
  var menuHoverLabel = document.getElementById('menu-anim-hover-label');

  function setTheme(theme, persist) {
    if (ALLOWED_THEMES.indexOf(theme) === -1) theme = 'quadriculado';
    root.setAttribute('data-theme', theme);
    labelTheme.textContent = THEME_LABELS[theme] || theme;
    var items = document.querySelectorAll('[data-set-theme]');
    for (var i = 0; i < items.length; i++) {
      items[i].setAttribute('aria-checked', items[i].getAttribute('data-set-theme') === theme ? 'true' : 'false');
    }
    if (persist) {
      try { localStorage.setItem('cat-aristoteles-theme', theme); } catch (e) {}
    }
  }

  function updateAnimLabels() {
    var mode = root.getAttribute('data-anim') || 'hover';
    var layout = root.getAttribute('data-layout') || 'mapa';
    menuHoverLabel.textContent = layout === 'estudo' ? 'Só no inspetor' : 'No Hover';
    if (mode === 'hover') {
      labelAnim.textContent = layout === 'estudo' ? 'Inspetor' : 'Hover';
    } else if (mode === 'always') {
      labelAnim.textContent = 'Sempre';
    } else {
      labelAnim.textContent = 'Pausado';
    }
    var items = document.querySelectorAll('[data-set-anim]');
    for (var i = 0; i < items.length; i++) {
      items[i].setAttribute('aria-checked', items[i].getAttribute('data-set-anim') === mode ? 'true' : 'false');
    }
  }

  function setAnim(mode, persist) {
    if (ALLOWED_ANIMS.indexOf(mode) === -1) mode = 'hover';
    root.setAttribute('data-anim', mode);
    updateAnimLabels();
    if (persist) {
      try { localStorage.setItem('cat-aristoteles-anim', mode); } catch (e) {}
    }
    if (mode === 'paused') {
      resetAllDynamics();
    }
  }

  function setDensity(density, persist) {
    if (ALLOWED_DENSITIES.indexOf(density) === -1) density = 'resumo';
    root.setAttribute('data-density', density);
    var btns = document.querySelectorAll('[data-set-density]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-selected', btns[i].getAttribute('data-set-density') === density ? 'true' : 'false');
    }
    if (persist) {
      try { localStorage.setItem('cat-aristoteles-density', density); } catch (e) {}
    }
  }

  function setLayout(layout, persist) {
    if (ALLOWED_LAYOUTS.indexOf(layout) === -1) layout = 'mapa';
    root.setAttribute('data-layout', layout);
    var btns = document.querySelectorAll('[data-set-layout]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-selected', btns[i].getAttribute('data-set-layout') === layout ? 'true' : 'false');
    }
    updateAnimLabels();
    if (layout === 'estudo') {
      renderInspector(selectedId);
    }
    if (persist) {
      try { localStorage.setItem('cat-aristoteles-layout', layout); } catch (e) {}
    }
  }

  /* Bind control buttons */
  document.querySelectorAll('[data-set-layout]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLayout(this.getAttribute('data-set-layout'), true);
    });
  });

  document.querySelectorAll('[data-set-density]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setDensity(this.getAttribute('data-set-density'), true);
    });
  });

  document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setTheme(this.getAttribute('data-set-theme'), true);
      closeAllDropdowns();
    });
  });

  document.querySelectorAll('[data-set-anim]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setAnim(this.getAttribute('data-set-anim'), true);
      closeAllDropdowns();
    });
  });

  /* ---------- ESTUDO INSPECTOR ---------- */
  var inspKicker = document.getElementById('insp-kicker');
  var inspTitle = document.getElementById('insp-title');
  var inspTerms = document.getElementById('insp-terms');
  var inspSvgWrap = document.getElementById('insp-svg-wrap');
  var inspCaption = document.getElementById('insp-caption');
  var inspDef = document.getElementById('insp-def');
  var inspDeriv = document.getElementById('insp-deriv');
  var inspEx = document.getElementById('insp-ex');
  var inspNote = document.getElementById('insp-note');
  var inspCount = document.getElementById('insp-count');
  var inspPrev = document.getElementById('insp-prev');
  var inspNext = document.getElementById('insp-next');

  function renderInspector(id) {
    var item = findById(id) || CATEGORIES[0];
    selectedId = item.id;
    var idx = findIndex(item.id);

    inspKicker.textContent = item.group;
    inspTitle.textContent = item.title;
    inspTerms.textContent = item.terms;
    inspCaption.textContent = item.caption;
    inspDef.textContent = item.def;
    inspDeriv.textContent = item.deriv;
    inspEx.textContent = item.examples;
    inspNote.textContent = item.note;
    inspCount.textContent = item.id + ' / 10';
    inspSvgWrap.innerHTML = createCategorySvg(item.id, 'insp', false);

    var prevItem = CATEGORIES[(idx - 1 + CATEGORIES.length) % CATEGORIES.length];
    var nextItem = CATEGORIES[(idx + 1) % CATEGORIES.length];
    inspPrev.textContent = '← ' + prevItem.title.split(' ')[0];
    inspNext.textContent = nextItem.title.split(' ')[0] + ' →';

    var tiles = document.querySelectorAll('.tile[data-select-id]');
    for (var i = 0; i < tiles.length; i++) {
      var active = tiles[i].getAttribute('data-select-id') === item.id;
      tiles[i].classList.toggle('is-selected', active);
      tiles[i].setAttribute('aria-selected', active ? 'true' : 'false');
    }
  }

  function stepInspector(delta) {
    var idx = findIndex(selectedId);
    var nextIdx = (idx + delta + CATEGORIES.length) % CATEGORIES.length;
    renderInspector(CATEGORIES[nextIdx].id);
  }

  document.querySelectorAll('.tile[data-select-id]').forEach(function (tile) {
    tile.addEventListener('click', function () {
      renderInspector(this.getAttribute('data-select-id'));
      if (window.innerWidth <= 960) {
        var insp = document.querySelector('.inspector');
        if (insp && insp.scrollIntoView) insp.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    tile.addEventListener('mouseenter', function () { hoveredEl = this; });
    tile.addEventListener('mouseleave', function () { if (hoveredEl === this) hoveredEl = null; });
  });

  inspPrev.addEventListener('click', function () { stepInspector(-1); });
  inspNext.addEventListener('click', function () { stepInspector(1); });

  /* ---------- DETAIL MODAL (Mapa & Editorial) ---------- */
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

  function openModal(id) {
    var item = findById(id);
    if (!item) return;
    currentModalIndex = findIndex(item.id);
    modalBadge.textContent = item.id;
    modalTitle.textContent = item.title;
    modalTerms.textContent = item.terms;
    modalGroupChip.textContent = item.group;
    modalDef.textContent = item.def;
    modalDeriv.textContent = item.deriv;
    modalExamples.textContent = item.examples;
    modalNote.textContent = item.note;
    modalIconFrame.innerHTML = createCategorySvg(item.id, 'modal', true);
    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    modalBackdrop.querySelector('.modal-dialog').focus({ preventScroll: true });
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

  document.querySelectorAll('.card[data-id], .cl-card[data-id], .open-cell[data-id]').forEach(function (el) {
    var id = el.getAttribute('data-id');
    el.addEventListener('click', function () { openModal(id); });
    el.addEventListener('mouseenter', function () { hoveredEl = this; });
    el.addEventListener('mouseleave', function () { if (hoveredEl === this) hoveredEl = null; });
    el.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        openModal(id);
      }
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalPrev.addEventListener('click', function () { stepModal(-1); });
  modalNext.addEventListener('click', function () { stepModal(1); });
  modalBackdrop.addEventListener('click', function (ev) {
    if (ev.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      closeAllDropdowns();
      if (modalBackdrop.classList.contains('open')) closeModal();
      return;
    }
    if (modalBackdrop.classList.contains('open')) {
      if (ev.key === 'ArrowLeft') stepModal(-1);
      else if (ev.key === 'ArrowRight') stepModal(1);
    } else if (root.getAttribute('data-layout') === 'estudo') {
      if (ev.key === 'ArrowLeft') stepInspector(-1);
      else if (ev.key === 'ArrowRight') stepInspector(1);
    }
  });

  /* ---------- rAF DYNAMICS (05, 06, 09) ---------- */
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
    var dot = svg.querySelector('.act-impulse');
    var target = svg.querySelector('.act-target');
    var arc = svg.querySelector('.act-arc');
    if (!active) {
      if (dot) dot.setAttribute('opacity', '0');
      if (target) target.setAttribute('cx', '132');
      if (arc) { arc.setAttribute('opacity', '1'); arc.setAttribute('stroke-width', '1.6'); }
      return;
    }
    var travelT = Math.min(1, phase / 0.72);
    var p = quadBezier(travelT, { x: 60, y: 50 }, { x: 88, y: 38 }, { x: 111, y: 50 });
    var dotOp = phase < 0.72 ? (phase < 0.08 ? phase / 0.08 : 1) : Math.max(0, 1 - (phase - 0.72) / 0.10);
    if (dot) {
      dot.setAttribute('cx', p.x.toFixed(2));
      dot.setAttribute('cy', p.y.toFixed(2));
      dot.setAttribute('opacity', dotOp.toFixed(2));
    }
    var recoil = 0, arcBoost = 0;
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
    var recoil = 0, arcBoost = 0;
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
    var d1 = svg.querySelector('.pos-dot-1');
    var d2 = svg.querySelector('.pos-dot-2');
    var d3 = svg.querySelector('.pos-dot-3');
    var top1 = svg.querySelector('.pos-arc-top-1');
    var bot1 = svg.querySelector('.pos-arc-bot-1');
    var top2 = svg.querySelector('.pos-arc-top-2');
    var bot2 = svg.querySelector('.pos-arc-bot-2');

    var y1 = 57, y2 = 57, y3 = 57;
    if (active) {
      var cycle = (elapsed / 6.0) % 3;
      var poses = [[57, 57, 57], [62, 49, 62], [63, 57, 51]];
      var i0 = Math.floor(cycle);
      var i1 = (i0 + 1) % 3;
      var w = smoothstep(0.18, 0.82, cycle - i0);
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

  function resetAllDynamics() {
    document.querySelectorAll('.svg-05').forEach(function (svg) { updateActionSvg(svg, 0, false); });
    document.querySelectorAll('.svg-06').forEach(function (svg) { updatePassionSvg(svg, 0, false); });
    document.querySelectorAll('.svg-09').forEach(function (svg) { updatePostureSvg(svg, 0, false); });
  }

  function isSvgActive(svg, animMode) {
    if (svg.closest('.insp-stage') || svg.closest('.modal-backdrop.open')) return true;
    if (animMode === 'always') return true;
    if (animMode === 'hover' && hoveredEl && hoveredEl.contains(svg)) return true;
    return false;
  }

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var startTime = performance.now();

  function isSvgVisible(svg) {
    var rect = svg.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function tick(now) {
    var elapsed = (now - startTime) / 1000;
    var animMode = root.getAttribute('data-anim') || 'hover';
    var running = !isStatic && !prefersReduced && animMode !== 'paused';
    var phase05 = (elapsed / 2.2) % 1;
    var phase06 = ((elapsed + 1.1) / 2.2) % 1;

    document.querySelectorAll('.svg-05').forEach(function (svg) {
      if (isSvgVisible(svg)) updateActionSvg(svg, phase05, running && isSvgActive(svg, animMode));
    });
    document.querySelectorAll('.svg-06').forEach(function (svg) {
      if (isSvgVisible(svg)) updatePassionSvg(svg, phase06, running && isSvgActive(svg, animMode));
    });
    document.querySelectorAll('.svg-09').forEach(function (svg) {
      if (isSvgVisible(svg)) updatePostureSvg(svg, elapsed, running && isSvgActive(svg, animMode));
    });

    requestAnimationFrame(tick);
  }

  /* ---------- INIT ---------- */
  setTheme(root.getAttribute('data-theme') || 'quadriculado', false);
  setDensity(root.getAttribute('data-density') || 'resumo', false);
  setLayout(root.getAttribute('data-layout') || 'mapa', false);
  setAnim(root.getAttribute('data-anim') || 'hover', false);
  renderInspector(selectedId);

  window.addEventListener('hashchange', function () {
    var p = readParams();
    if (p.get('theme')) setTheme(p.get('theme'), false);
    if (p.get('layout')) setLayout(p.get('layout'), false);
    if (p.get('density')) setDensity(p.get('density'), false);
    if (p.get('anim')) setAnim(p.get('anim'), false);
    if (p.get('selected')) renderInspector(p.get('selected'));
    if (p.get('modal')) openModal(p.get('modal'));
  });

  if (isStatic) {
    resetAllDynamics();
  } else {
    var initialModal = params.get('modal');
    if (initialModal) openModal(initialModal);
    requestAnimationFrame(tick);
  }

  /* ---------- AUTOMATED SELFTEST (?selftest=1) ---------- */
  if (params.get('selftest') === '1') {
    var errors = [];
    window.addEventListener('error', function (e) { errors.push(String(e.message || e)); });
    window.addEventListener('unhandledrejection', function (e) { errors.push(String(e.reason || e)); });

    setTimeout(function () {
      var report = {
        viewport: { w: window.innerWidth, h: window.innerHeight },
        errors: errors,
        duplicateIds: [],
        overflows: {},
        modalCheck: null,
        inspectorCheck: null,
        urlTransformScaleFound: false
      };

      // Check duplicate IDs
      var seen = {};
      document.querySelectorAll('[id]').forEach(function (el) {
        var id = el.getAttribute('id');
        if (seen[id]) report.duplicateIds.push(id);
        seen[id] = true;
      });

      // Check no transform: scale in inline styles / CSS rules
      var cssText = '';
      for (var sIdx = 0; sIdx < document.styleSheets.length; sIdx++) {
        try {
          var rules = document.styleSheets[sIdx].cssRules;
          for (var rIdx = 0; rIdx < rules.length; rIdx++) {
            var rt = rules[rIdx].cssText;
            if (rt.indexOf('will-change') !== -1 && rt.indexOf('transform') !== -1) {
              report.urlTransformScaleFound = true;
            }
          }
        } catch (e) {}
      }

      // Check overflow across all layout/density states
      var states = [
        { layout: 'mapa', density: 'resumo' },
        { layout: 'mapa', density: 'completo' },
        { layout: 'estudo', density: 'resumo' },
        { layout: 'editorial', density: 'resumo' },
        { layout: 'classico', density: 'resumo' }
      ];

      states.forEach(function (st) {
        setLayout(st.layout, false);
        setDensity(st.density, false);
        var key = st.layout + '-' + st.density;
        var shell = document.querySelector('.page-shell');
        report.overflows[key] = {
          docScrollH: document.documentElement.scrollHeight,
          docClientH: document.documentElement.clientHeight,
          docScrollW: document.documentElement.scrollWidth,
          docClientW: document.documentElement.clientWidth,
          shellScrollH: shell.scrollHeight,
          shellClientH: shell.clientHeight,
          shellScrollW: shell.scrollWidth,
          shellClientW: shell.clientWidth,
          ok: (shell.scrollHeight <= shell.clientHeight + 1) && (shell.scrollWidth <= shell.clientWidth + 1)
        };
      });

      // Test Inspector navigation
      setLayout('estudo', false);
      renderInspector('01');
      stepInspector(1);
      report.inspectorCheck = { selectedAfterNext: selectedId, title: inspTitle.textContent };

      // Test Modal open/nav/close and unique IDs when open
      setLayout('mapa', false);
      openModal('03');
      var modalDupes = [];
      var mSeen = {};
      document.querySelectorAll('[id]').forEach(function (el) {
        var id = el.getAttribute('id');
        if (mSeen[id]) modalDupes.push(id);
        mSeen[id] = true;
      });
      stepModal(1);
      var steppedTitle = modalTitle.textContent;
      closeModal();
      report.modalCheck = { modalDupes: modalDupes, steppedTitle: steppedTitle, closedHidden: modalBackdrop.getAttribute('aria-hidden') };

      var pre = document.createElement('pre');
      pre.id = 'selftest-result';
      pre.style.display = 'none';
      pre.textContent = JSON.stringify(report);
      document.body.appendChild(pre);
    }, 120);
  }
})();
