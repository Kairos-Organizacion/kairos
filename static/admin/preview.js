/* Vista previa de la portada en el panel (Páginas fijas > Inicio y Apariencia).
   Es una aproximación: el sitio real se arma con Hugo. */
(function () {
  var PALETAS = {
    kairos:    { a: '160,62,45',  d: '132,48,36', s: '249,232,226', i: '104,39,31' },
    salvia:    { a: '66,103,79',  d: '54,83,65',  s: '230,238,231', i: '45,67,54' },
    tinta:     { a: '47,76,133',  d: '38,60,106', s: '224,231,243', i: '31,48,84' },
    borravino: { a: '134,44,72',  d: '108,36,59', s: '245,224,229', i: '85,29,48' },
    ocre:      { a: '145,100,24', d: '115,79,22', s: '247,237,205', i: '90,62,21' }
  };

  function get(entry, key) {
    var v = entry.getIn(['data', key]);
    return v == null ? '' : v;
  }

  function portada(opts) {
    var p = PALETAS[opts.paleta] || PALETAS.kairos;
    var style = { '--acc': 'rgb(' + p.a + ')', '--acc-dark': 'rgb(' + p.d + ')', '--acc-soft': 'rgb(' + p.s + ')', '--acc-soft-ink': 'rgb(' + p.i + ')' };
    var botones = [];
    if (opts.b1) botones.push(h('span', { className: 'kp-btn kp-btn--p' }, opts.b1));
    if (opts.b2) botones.push(h('span', { className: 'kp-btn' }, opts.b2));
    return h('div', { className: 'kp', style: style },
      h('div', { className: 'kp-nav' },
        h('span', { className: 'kp-logo' }, 'Kairós'),
        h('span', { className: 'kp-menu' }, h('span', {}, 'Escritos'), h('span', {}, 'Charlas'), h('span', {}, 'Videos'), h('span', {}, 'Grupos'), h('span', {}, 'Nosotros'))),
      h('div', { className: 'kp-hero' },
        opts.eyebrow ? h('p', { className: 'kp-eyebrow' }, opts.eyebrow) : null,
        h('h1', { className: 'kp-title' }, 'Kairós'),
        opts.lema ? h('p', { className: 'kp-lead' }, opts.lema) : null,
        opts.cuerpo ? h('div', { className: 'kp-intro' }, opts.cuerpo) : null,
        botones.length ? h('div', { className: 'kp-ctas' }, botones) : null),
      h('div', { className: 'kp-block' },
        h('div', { className: 'kp-head' }, h('h2', {}, 'Grupos de estudio'), h('span', {}, 'Ver todos →')),
        h('div', { className: 'kp-card' },
          h('span', { className: 'kp-badge' }, 'Inscripción abierta'),
          h('h3', {}, 'Ejemplo de tarjeta'),
          h('p', { className: 'kp-meta' }, 'Martes de 19 a 20:30 h'))),
      h('p', { className: 'kp-note' }, 'Vista aproximada. Las charlas, escritos y videos aparecen solos debajo, según lo que carguen.'));
  }

  function PreviewInicio(props) {
    var e = props.entry;
    return portada({
      paleta: 'kairos',
      eyebrow: get(e, 'eyebrow'), lema: get(e, 'lema'),
      b1: get(e, 'boton1_texto'), b2: get(e, 'boton2_texto'),
      cuerpo: props.widgetFor('body')
    });
  }

  function PreviewApariencia(props) {
    return portada({
      paleta: get(props.entry, 'paleta') || 'kairos',
      eyebrow: 'καιρός · el tiempo oportuno', lema: 'Grupo de estudio de psicología y psicoanálisis.',
      b1: 'Grupos de estudio', b2: 'Próximas charlas', cuerpo: null
    });
  }

  // Si algo falla al dibujar, se muestra el error en la vista previa (en vez de dejarla en blanco).
  function segura(fn) {
    return function (props) {
      try { return fn(props); }
      catch (err) { return h('pre', { style: { padding: '1rem', whiteSpace: 'pre-wrap', color: '#b00020' } }, 'Error en la vista previa: ' + (err && err.message)); }
    };
  }

  CMS.registerPreviewStyle('/admin/preview.css');
  CMS.registerPreviewTemplate('inicio', segura(PreviewInicio));
  CMS.registerPreviewTemplate('apariencia', segura(PreviewApariencia));
})();
