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

  var HEX = /^#[0-9a-fA-F]{6}$/;
  function rgb(hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); }); }
  // Mezcla dos colores (#rrggbb) en la proporción k (0 = a, 1 = b), igual que el sitio.
  function mix(a, b, k) {
    var x = rgb(a), y = rgb(b);
    return 'rgb(' + x.map(function (v, i) { return Math.round(v + (y[i] - v) * k); }).join(',') + ')';
  }
  var RADIOS = { redondeados: '999px', suaves: '8px', rectos: '0' };
  var FUENTES = {
    clasica:   { d: '"EB Garamond", Garamond, Georgia, serif', s: '"Source Serif 4", Georgia, serif' },
    editorial: { d: '"Playfair Display", Georgia, serif', s: '"Source Serif 4", Georgia, serif' },
    moderna:   { d: '"Inter", system-ui, sans-serif', s: '"Inter", system-ui, sans-serif' }
  };

  function portada(opts) {
    var p = PALETAS[opts.paleta] || PALETAS.kairos;
    var style = { '--acc': 'rgb(' + p.a + ')', '--acc-dark': 'rgb(' + p.d + ')', '--acc-soft': 'rgb(' + p.s + ')', '--acc-soft-ink': 'rgb(' + p.i + ')' };
    var c = opts.custom || {};
    if (HEX.test(c.acento)) {
      style['--acc'] = c.acento; style['--acc-dark'] = mix(c.acento, '#000000', 0.2);
      style['--acc-soft'] = mix(c.acento, '#ffffff', 0.85); style['--acc-soft-ink'] = mix(c.acento, '#000000', 0.4);
    }
    var fondo = HEX.test(c.fondo) ? c.fondo : '#fbf8f3';
    if (HEX.test(c.fondo)) { style['--bg'] = fondo; style['--line'] = mix(fondo, '#000000', 0.09); style['--card'] = mix(fondo, '#000000', 0.012); }
    if (HEX.test(c.texto)) { style['--ink'] = c.texto; style['--muted'] = mix(c.texto, fondo, 0.45); }
    if (RADIOS[c.botones]) style['--btn-r'] = RADIOS[c.botones];
    if (FUENTES[c.tipografia]) { style['--f-display'] = FUENTES[c.tipografia].d; style['--f-serif'] = FUENTES[c.tipografia].s; }
    var botones = [];
    if (opts.b1) botones.push(h('span', { className: 'kp-btn kp-btn--p' }, opts.b1));
    if (opts.b2) botones.push(h('span', { className: 'kp-btn' }, opts.b2));
    return h('div', { className: 'kp-root', style: style }, h('div', { className: 'kp' },
      h('div', { className: 'kp-nav' },
        h('span', { className: 'kp-logo' }, 'Kairós'),
        h('span', { className: 'kp-menu' }, h('span', {}, 'Escritos'), h('span', {}, 'Charlas'), h('span', {}, 'Videos'), h('span', {}, 'Grupos'), h('span', {}, 'Recomendaciones'), h('span', {}, 'Nosotros'))),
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
      h('p', { className: 'kp-note' }, 'Vista aproximada. Las charlas, escritos y videos aparecen solos debajo, según lo que carguen.')));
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
      custom: { acento: get(props.entry, 'color_acento'), fondo: get(props.entry, 'color_fondo'), texto: get(props.entry, 'color_texto'),
                botones: get(props.entry, 'botones'), tipografia: get(props.entry, 'tipografia') },
      eyebrow: 'καιρός · el tiempo oportuno', lema: 'Grupo de estudio de psicología y psicoanálisis.',
      b1: 'Grupos de estudio', b2: 'Próximas charlas', cuerpo: null
    });
  }

  // ---------- Páginas de contenido (escritos, charlas, videos, grupos) ----------
  function datos(entry) {
    var d = entry.get ? entry.get('data') : null;
    return d && d.toJS ? d.toJS() : (entry.data || {});
  }

  function ytId(url) {
    var m = String(url || '').match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(String(url || '').trim()) ? String(url).trim() : '';
  }

  function fechaLarga(v, conHora) {
    var t = new Date(v);
    if (!v || isNaN(t)) return '';
    var f = t.toLocaleDateString('es-AR', { weekday: conHora ? 'long' : undefined, day: 'numeric', month: 'long', year: 'numeric' });
    return conHora ? f + ', ' + t.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' h' : f;
  }

  function navbar() {
    return h('div', { className: 'kp-nav' },
      h('span', { className: 'kp-logo' }, 'Kairós'),
      h('span', { className: 'kp-menu' }, h('span', {}, 'Escritos'), h('span', {}, 'Charlas'), h('span', {}, 'Videos'), h('span', {}, 'Grupos'), h('span', {}, 'Recomendaciones'), h('span', {}, 'Nosotros')));
  }

  var SECCIONES = { escritos: 'Escritos', charlas: 'Charlas', videos: 'Videos', grupos: 'Grupos de estudio', recomendaciones: 'Recomendaciones' };

  function pagina(tipo, props) {
    var d = datos(props.entry);
    var filas = [];
    function fila(k, v) { if (v) filas.push(h('dt', {}, k), h('dd', {}, v)); }
    if (tipo === 'charlas') fila('Fecha', fechaLarga(d.fecha_evento, true));
    if (tipo === 'grupos') fila('Horario', d.horario);
    if (tipo === 'recomendaciones') { fila('Tipo', d.tipo); fila('Autor/a', d.autor); fila('Año', d.anio); }
    fila('Modalidad', d.modalidad);
    fila('Lugar', d.lugar);
    var hayFicha = (tipo === 'charlas' || tipo === 'grupos' || tipo === 'recomendaciones') && (filas.length || d.estado || d.inscripcion || d.enlace);

    var video = null;
    if (tipo === 'videos') {
      var id = ytId(d.youtube);
      video = id
        ? h('div', { className: 'kp-video' }, h('img', { src: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg', alt: '' }), h('span', { className: 'kp-play' }, '▶'))
        : h('div', { className: 'kp-video kp-video--vacio' }, 'Pegá un link de YouTube para ver el video acá');
    }

    var mostrarFecha = tipo === 'escritos' || tipo === 'videos';
    var tags = (d.tags || []).map(function (t) { return h('span', { className: 'kp-tag' }, t); });

    return h('div', { className: 'kp-root' }, h('div', { className: 'kp' },
      navbar(),
      h('div', { className: 'kp-page' },
        video,
        h('p', { className: 'kp-crumb' }, SECCIONES[tipo] + ' /'),
        h('h1', { className: 'kp-h1' }, d.title || 'Sin título'),
        mostrarFecha && d.date ? h('p', { className: 'kp-meta' }, fechaLarga(d.date, false)) : null,
        tipo === 'escritos' && d.autor ? h('p', { className: 'kp-autor' }, h('em', {}, (d.autor_rotulo === 'Sin rótulo' ? '' : (d.autor_rotulo || 'Autor') + ': ') + d.autor)) : null,
        tags.length ? h('div', { className: 'kp-tags' }, tags) : null,
        hayFicha ? h('div', { className: 'kp-ficha' },
          d.estado ? h('p', { className: 'kp-estado' }, d.estado) : null,
          filas.length ? h('dl', {}, filas) : null,
          d.inscripcion ? h('span', { className: 'kp-boton' }, 'Inscribirme') : null,
          d.enlace ? h('span', { className: 'kp-boton' }, 'Ver más') : null) : null,
        (tipo === 'charlas' || tipo === 'grupos' || tipo === 'recomendaciones') && d.featureimage ? h('div', { className: 'kp-flyer' }, props.widgetFor('featureimage')) : null,
        h('div', { className: 'kp-body' }, props.widgetFor('body')),
        h('p', { className: 'kp-note' }, 'Vista aproximada de la página.'))));
  }

  // ---------- Nosotros (con formulario de contacto) ----------
  function PreviewNosotros(props) {
    var d = datos(props.entry);
    var campo = function (txt, area) {
      return h('div', { className: 'kp-campo' }, h('span', {}, txt), h('div', { className: 'kp-input' + (area ? ' kp-input--area' : '') }));
    };
    return h('div', { className: 'kp-root' }, h('div', { className: 'kp' },
      navbar(),
      h('div', { className: 'kp-page' },
        h('h1', { className: 'kp-h1' }, d.title || 'Nosotros'),
        h('div', { className: 'kp-body' }, props.widgetFor('body')),
        d.formulario_clave
          ? h('div', { className: 'kp-contacto' },
              h('h2', {}, d.formulario_titulo || 'Escribinos'),
              campo('Nombre'), campo('Email'), campo('Mensaje', true),
              h('span', { className: 'kp-boton' }, 'Enviar'))
          : h('p', { className: 'kp-note' }, 'El formulario de contacto aparece cuando cargás la clave de Web3Forms.'),
        h('p', { className: 'kp-note' }, 'Vista aproximada de la página.'))));
  }

  // Si algo falla al dibujar, se muestra el error en la vista previa (en vez de dejarla en blanco).
  function segura(fn) {
    return function (props) {
      try { return fn(props); }
      catch (err) { return h('pre', { style: { padding: '1rem', whiteSpace: 'pre-wrap', color: '#b00020' } }, 'Error en la vista previa: ' + (err && err.message)); }
    };
  }

  // Campo propio "clave": se escribe oculto (••••) y tiene un botón para mostrarlo.
  CMS.registerWidget('clave',
    createClass({
      render: function () {
        var props = this.props;
        var campo = h('input', {
          type: 'password',
          id: props.forID,
          className: props.classNameWrapper,
          value: props.value || '',
          autoComplete: 'off',
          style: { flex: '1 1 auto', minWidth: 0 },
          onChange: function (e) { props.onChange(e.target.value); }
        });
        var boton = h('button', {
          type: 'button',
          style: { marginLeft: '0.5rem', padding: '0 0.8rem', cursor: 'pointer' },
          onClick: function (e) {
            var i = e.currentTarget.previousSibling;
            var oculto = i.type === 'password';
            i.type = oculto ? 'text' : 'password';
            e.currentTarget.textContent = oculto ? 'Ocultar' : 'Mostrar';
          }
        }, 'Mostrar');
        return h('div', { style: { display: 'flex', alignItems: 'stretch' } }, campo, boton);
      }
    }),
    createClass({ render: function () { return h('span', {}, ''); } })
  );

  CMS.registerPreviewStyle('/admin/preview.css');
  CMS.registerPreviewTemplate('inicio', segura(PreviewInicio));
  CMS.registerPreviewTemplate('apariencia', segura(PreviewApariencia));
  CMS.registerPreviewTemplate('nosotros', segura(PreviewNosotros));
  ['escritos', 'charlas', 'videos', 'grupos', 'recomendaciones'].forEach(function (tipo) {
    CMS.registerPreviewTemplate(tipo, segura(function (props) { return pagina(tipo, props); }));
  });
})();
