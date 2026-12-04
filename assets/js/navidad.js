/* AR Créditos · TEMPORADA NAVIDEÑA (assets/css/navidad.css)
   Agrega la decoración de fiestas sin tocar el HTML de las páginas:
   gorro en el sello, trineo arrastrando el nombre, luces que titilan, nieve, guirnaldas y saludo en el pie.
   Para quitarla: borrar las dos líneas de navidad.css y navidad.js de cada página. */
(function () {
  'use strict';
  var html = document.documentElement;
  html.classList.add('xmas');
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ROJO = '#d42a2a', ROJO_OSC = '#a51c1c', ORO = '#f3c74e', PIEL = '#f2c9a5';

  /* ---------------------------------------------------------------- gorro de Papá Noel */
  var GORRO =
    '<svg viewBox="0 0 120 100" aria-hidden="true" focusable="false">' +
      '<path d="M18 74C22 44 38 18 62 10c18-6 38 2 46 26l-8 4c-6-12-14-16-20-14 8 16 14 32 18 48Z" fill="' + ROJO + '"/>' +
      '<path d="M62 10c18-6 38 2 46 26l-8 4c-6-12-14-16-20-14-10-4-14-10-18-16Z" fill="' + ROJO_OSC + '"/>' +
      '<path d="M32 70c4-22 12-38 26-48" stroke="#ff7a7a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>' +
      '<rect x="10" y="66" width="98" height="24" rx="12" fill="#fff"/>' +
      '<path d="M18 82q9 4 18 0t18 0 18 0 18 0" stroke="#d9e0e8" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<g class="xm-pompon"><circle cx="104" cy="44" r="11" fill="#fff"/><circle cx="100" cy="40" r="4" fill="#eef2f6"/></g>' +
    '</svg>';

  function ponerGorro(el, clase) {
    if (!el || el.querySelector('.xm-hat')) return;
    var s = document.createElement('span');
    s.className = 'xm-hat ' + (clase || '');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = GORRO;
    el.appendChild(s);
  }
  ponerGorro(document.querySelector('.hdr__brand'), 'xm-hat--seal');
  ponerGorro(document.querySelector('.hdr__mini'), 'xm-hat--mini');
  ponerGorro(document.querySelector('.social-float__btn--wa'), 'xm-hat--wa');

  /* ---------------------------------------------------------------- reno (se dibuja dos veces) */
  function reno(x, y, demora, narizRoja) {
    return '<g transform="translate(' + x + ' ' + y + ')"><g class="xm-deer" style="animation-delay:' + demora + 's">' +
      '<g class="xm-leg xm-leg--b" style="animation-delay:' + demora + 's"><path d="M-10 4-15 16M-6 5-4 17"/></g>' +
      '<g class="xm-leg xm-leg--f" style="animation-delay:' + demora + 's"><path d="M10 4l5 11M6 5l2 12"/></g>' +
      '<path d="M-14-3l-6-3 2 6z" fill="#e3c39b"/>' +
      '<ellipse rx="15" ry="7" fill="#b07a4f"/>' +
      '<ellipse cy="3" rx="10" ry="3" fill="#d8b48a"/>' +
      '<path d="M9-3l8-11 5 2-7 14Z" fill="#b07a4f"/>' +
      '<ellipse cx="23" cy="-14" rx="7" ry="4" fill="#b07a4f" transform="rotate(-12 23 -14)"/>' +
      '<path d="M19-17l-3-9m1.6 4-4-2M22-18l2-9m-.6 4 4-2" stroke="#ecdcbf" stroke-width="1.6" stroke-linecap="round" fill="none"/>' +
      '<circle cx="23" cy="-15.5" r=".95" fill="#111"/>' +
      '<circle cx="30" cy="-15.4" r="' + (narizRoja ? 2.3 : 1.7) + '" fill="' + (narizRoja ? '#ff3b3b' : '#3a2616') + '"' + (narizRoja ? ' class="xm-nose"' : '') + '/>' +
      '<path d="M8-6l4 10" stroke="' + ROJO + '" stroke-width="2.6"/>' +
      '<circle cx="11.4" cy="2.4" r="2" fill="' + ORO + '"/>' +
    '</g></g>';
  }

  /* ---------------------------------------------------------------- trineo arrastrando el nombre */
  var TRINEO =
    '<svg class="xm-sleigh" viewBox="0 0 260 80" aria-hidden="true" focusable="false">' +
      '<path class="xm-rope" d="M0 46Q20 60 38 52" stroke="#ecdcbf" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M92 33Q122 52 152 44Q184 40 214 34" stroke="#c99a6b" stroke-width="1.3" fill="none"/>' +
      '<g fill="' + ORO + '"><circle cx="118" cy="44" r="2"/><circle cx="134" cy="47" r="2"/><circle cx="180" cy="40" r="2"/><circle cx="196" cy="37" r="2"/></g>' +
      '<g class="xm-sl">' +
        '<path d="M42 34c-4-14 8-22 16-16 4 4 2 12 0 16Z" fill="#7a5230"/>' +
        '<path d="M46 22l6-4 3 5z" fill="#2f8f4e"/><circle cx="54" cy="20" r="2" fill="' + ORO + '"/>' +
        '<ellipse cx="72" cy="30" rx="12" ry="11" fill="' + ROJO + '"/>' +
        '<path d="M80 26l10 6" stroke="' + ROJO + '" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="91" cy="32.5" r="2.8" fill="#1c1c1c" stroke="#fff" stroke-width=".8"/>' +
        '<circle cx="74" cy="15" r="6" fill="' + PIEL + '"/>' +
        '<path d="M68 16q6 12 12 0-2 7-6 8-4-1-6-8Z" fill="#fff"/>' +
        '<path d="M67 13q2-10 12-6 4 2 7 7Z" fill="' + ROJO + '"/>' +
        '<rect x="66" y="10.5" width="15" height="4" rx="2" fill="#fff"/>' +
        '<circle cx="87.5" cy="14" r="2.6" fill="#fff"/>' +
        '<path d="M36 34h60c8 0 12-4 12-10 0-4-4-6-7-4 2 2 1 6-2 7l-3 3v14c0 8-6 14-14 14H48c-8 0-12-6-12-14Z" fill="#c21f2c"/>' +
        '<path d="M38 40h56" stroke="' + ORO + '" stroke-width="2"/>' +
        '<path d="M48 58v8M84 58v8" stroke="' + ORO + '" stroke-width="2.5"/>' +
        '<path d="M30 60c0 6 4 7 10 7h60c8 0 12-5 10-11" fill="none" stroke="' + ORO + '" stroke-width="3" stroke-linecap="round"/>' +
      '</g>' +
      reno(158, 50, -0.15, false) +
      reno(218, 40, 0, true) +
    '</svg>';

  /* ---------------------------------------------------------------- luces debajo del nombre */
  var COLORES = ['#ff3b3b', '#ffc93c', '#2ecc71', '#3aa0ff'];
  function luces(n) {
    var paso = 100 / n, d = 'M0 2';
    var focos = '';
    for (var i = 0; i < n; i++) {
      var x0 = i * paso, mid = x0 + paso / 2, x1 = x0 + paso;
      d += 'Q' + mid.toFixed(2) + ' 14 ' + x1.toFixed(2) + ' 2';
      focos += '<i class="xm-bulb' + (i % 2 ? ' xm-bulb--b' : '') + '" style="left:' + mid.toFixed(2) + '%;--c:' + COLORES[i % 4] +
        ';--r:' + (i % 2 ? 8 : -8) + 'deg"></i>';
    }
    return '<span class="xm-lights" aria-hidden="true">' +
      '<svg viewBox="0 0 100 14" preserveAspectRatio="none" focusable="false"><path d="' + d + '" fill="none" stroke="#3d5a40" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>' +
      focos + '</span>';
  }

  var nombre = document.querySelector('.hdr__name');
  if (nombre && !nombre.querySelector('.xm-title')) {
    var texto = nombre.textContent.trim();
    nombre.innerHTML = '<span class="xm-title"><span class="xm-title__txt">' + texto + '</span>' + luces(9) + '</span>' + TRINEO;
  }

  /* ---------------------------------------------------------------- moño de regalo en el calendario del hero */
  var media = document.querySelector('.hero__media--ui');
  if (media && !media.querySelector('.xm-bow')) {
    var mono = document.createElement('span');
    mono.className = 'xm-bow';
    mono.setAttribute('aria-hidden', 'true');
    mono.innerHTML =
      '<svg viewBox="0 0 100 80" focusable="false">' +
        '<path d="M50 40C30 10 6 8 8 28c2 16 26 16 42 12Z" fill="' + ROJO + '"/>' +
        '<path d="M50 40C70 10 94 8 92 28c-2 16-26 16-42 12Z" fill="' + ROJO + '"/>' +
        '<path d="M50 40C36 22 20 18 18 28c0 8 18 12 32 12Z M50 40c14-18 30-22 32-12 0 8-18 12-32 12Z" fill="' + ROJO_OSC + '"/>' +
        '<path d="M46 42 32 76l10-4 6 8 4-36Z M54 42l14 34-10-4-6 8-4-36Z" fill="#b8222b"/>' +
        '<ellipse cx="50" cy="40" rx="9" ry="8" fill="#ff4d4d"/>' +
      '</svg>';
    media.appendChild(mono);
  }

  /* ---------------------------------------------------------------- saludo en el pie */
  var legal = document.querySelector('.footer__legal');
  if (legal && !document.querySelector('.xm-greet')) {
    var p = document.createElement('p');
    p.className = 'xm-greet';
    p.innerHTML =
      '<svg viewBox="0 0 24 28" width="22" height="26" aria-hidden="true" focusable="false">' +
        '<path d="M12 1l1.2 2.6 2.8.3-2.1 1.9.6 2.8L12 7.2 9.5 8.6l.6-2.8L8 3.9l2.8-.3Z" fill="' + ORO + '"/>' +
        '<path d="M12 7 5 15h3.5L4 21h16l-4.5-6H19Z" fill="#2f8f4e"/>' +
        '<rect x="10.5" y="21" width="3" height="4" fill="#7a5230"/>' +
        '<circle cx="9" cy="17" r="1.2" fill="#ff3b3b"/><circle cx="14.5" cy="12.5" r="1.1" fill="' + ORO + '"/><circle cx="15" cy="18.5" r="1.2" fill="#3aa0ff"/>' +
      '</svg>' +
      '<span><strong>¡Felices fiestas!</strong> Gracias a los comercios que confiaron en nosotros este año. Que el 2027 venga con muchas ventas.</span>';
    legal.parentNode.insertBefore(p, legal);
  }

  /* ---------------------------------------------------------------- nieve */
  if (quieto) return;
  var lienzo = document.createElement('canvas');
  lienzo.className = 'xm-snow';
  lienzo.setAttribute('aria-hidden', 'true');
  document.body.appendChild(lienzo);
  var ctx = lienzo.getContext('2d');
  var copos = [], W = 0, H = 0, dpr = 1, corriendo = false, ultimo = 0;

  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cuantos = Math.round(Math.min(110, Math.max(35, W / 14)));
    while (copos.length < cuantos) copos.push(nuevo(true));
    copos.length = cuantos;
  }
  function nuevo(enCualquierAltura) {
    var r = Math.random() * 2.4 + 1;
    return {
      x: Math.random() * W, y: enCualquierAltura ? Math.random() * H : -10,
      r: r, v: r * 18 + 14, fase: Math.random() * 6.28, amp: Math.random() * 18 + 6, a: Math.random() * .45 + .5
    };
  }
  function cuadro(t) {
    if (!corriendo) return;
    var dt = Math.min((t - (ultimo || t)) / 1000, .05); ultimo = t;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < copos.length; i++) {
      var c = copos[i];
      c.y += c.v * dt; c.fase += dt * .9;
      if (c.y > H + 10) { copos[i] = c = nuevo(false); }
      var x = c.x + Math.sin(c.fase) * c.amp;
      ctx.beginPath();
      ctx.arc(x, c.y, c.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(255,255,255,' + c.a + ')';
      ctx.fill();
      ctx.lineWidth = .7;
      ctx.strokeStyle = 'rgba(140,160,185,' + (c.a * .45) + ')';
      ctx.stroke();
    }
    requestAnimationFrame(cuadro);
  }
  function arrancar() { if (corriendo) return; corriendo = true; ultimo = 0; requestAnimationFrame(cuadro); }
  function frenar() { corriendo = false; }
  medir();
  window.addEventListener('resize', medir, { passive: true });
  document.addEventListener('visibilitychange', function () { document.hidden ? frenar() : arrancar(); });
  arrancar();
})();
