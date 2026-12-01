/* ==========================================================
   Discover Colombia - Elementos dinámicos con JavaScript
   1) Menú desplegable (mouseover / mouseout + teclado + toque)
   2) Slider de imágenes (setInterval + navegación manual)
   3) Mensajes personalizados (hora del día + idioma) con el DOM
   ========================================================== */

(function () {
  'use strict';

  /* ---------- Utilidades ---------- */

  // localStorage puede fallar (modo privado, archivos locales): se protege
  function leerPref(clave) {
    try { return localStorage.getItem(clave); } catch (e) { return null; }
  }
  function guardarPref(clave, valor) {
    try { localStorage.setItem(clave, valor); } catch (e) { /* sin almacenamiento */ }
  }

  var reducirMovimiento = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  /* ==========================================================
     TEXTOS EN VARIOS IDIOMAS
     Cada elemento con data-i18n="clave" cambia de texto, y cada
     imagen con data-i18n-alt="clave" cambia su atributo alt.
     ========================================================== */

  var TEXTOS = {
    es: {
      saltar: 'Saltar al contenido principal',
      nav_inicio: 'Inicio', nav_categorias: 'Categorías', nav_cultura: 'Cultura',
      nav_fauna: 'Fauna y Flora', nav_festividades: 'Festividades',
      nav_gastronomia: 'Gastronomía', nav_galeria: 'Galería',
      saludo_manana: 'Buenos días', saludo_tarde: 'Buenas tardes', saludo_noche: 'Buenas noches',
      bienvenida: 'bienvenido a Colombia',
      hero_titulo: 'Colombia se siente, Colombia se vive',
      hero_texto: 'Descubre la riqueza cultural, natural y gastronómica de uno de los países más diversos del mundo.',
      galeria_titulo: 'Galería de Colombia',
      cap_cultura: 'Cultura: colores y tradición', cap_fauna: 'Fauna: las guacamayas de la selva',
      cap_fest: 'Festividades: la Feria de las Flores', cap_gastro: 'Gastronomía: buñuelos con chocolate',
      alt_cultura: 'Tres mujeres sonrientes con vestidos tradicionales amarillos, azules y rojos y frutas sobre la cabeza',
      alt_fauna: 'Dos guacamayas rojas con alas azules y amarillas posadas en una rama frente al follaje verde',
      alt_fest: 'Figura gigante de un animal hecha con flores de colores mientras se prepara para un desfile de flores',
      alt_gastro: 'Buñuelos y pandebonos dorados servidos con tazas de chocolate caliente sobre una mesa de madera',
      cu_t: 'Cultura', cu_1: 'Carnaval de Barranquilla', cu_2: 'Danza y música tradicional', cu_3: 'Arte y tradiciones',
      fa_t: 'Fauna y Flora', fa_1: 'Guacamayas', fa_2: 'Selva amazónica', fa_3: 'Biodiversidad única',
      fe_t: 'Festividades', fe_1: 'Carnaval de Barranquilla', fe_2: 'Feria de las Flores', fe_3: 'Festival Vallenato',
      ga_t: 'Gastronomía', ga_1: 'Bandeja Paisa', ga_2: 'Ajiaco', ga_3: 'Arepas',
      slider_label: 'Galería de Colombia', prev: 'Imagen anterior', next: 'Imagen siguiente',
      pausar: 'Pausar presentación', reanudar: 'Reanudar presentación',
      ir_a: 'Ir a la imagen', de: 'de', puntos_label: 'Seleccionar imagen'
    },
    en: {
      saltar: 'Skip to main content',
      nav_inicio: 'Home', nav_categorias: 'Categories', nav_cultura: 'Culture',
      nav_fauna: 'Wildlife & Flora', nav_festividades: 'Festivals',
      nav_gastronomia: 'Gastronomy', nav_galeria: 'Gallery',
      saludo_manana: 'Good morning', saludo_tarde: 'Good afternoon', saludo_noche: 'Good evening',
      bienvenida: 'welcome to Colombia',
      hero_titulo: 'Feel Colombia, live Colombia',
      hero_texto: 'Discover the cultural, natural and culinary richness of one of the most diverse countries in the world.',
      galeria_titulo: 'Colombia Gallery',
      cap_cultura: 'Culture: colors and tradition', cap_fauna: 'Wildlife: the macaws of the jungle',
      cap_fest: 'Festivals: the Flower Fair', cap_gastro: 'Gastronomy: fritters with hot chocolate',
      alt_cultura: 'Three smiling women in traditional yellow, blue and red dresses with fruit on their heads',
      alt_fauna: 'Two red macaws with blue and yellow wings perched on a branch in front of green foliage',
      alt_fest: 'Giant animal figure made of colorful flowers while being prepared for a flower parade',
      alt_gastro: 'Golden fritters and cheese breads served with cups of hot chocolate on a wooden table',
      cu_t: 'Culture', cu_1: 'Barranquilla Carnival', cu_2: 'Traditional dance and music', cu_3: 'Art and traditions',
      fa_t: 'Wildlife & Flora', fa_1: 'Macaws', fa_2: 'Amazon rainforest', fa_3: 'Unique biodiversity',
      fe_t: 'Festivals', fe_1: 'Barranquilla Carnival', fe_2: 'Flower Fair', fe_3: 'Vallenato Festival',
      ga_t: 'Gastronomy', ga_1: 'Bandeja Paisa', ga_2: 'Ajiaco', ga_3: 'Arepas',
      slider_label: 'Colombia gallery', prev: 'Previous image', next: 'Next image',
      pausar: 'Pause slideshow', reanudar: 'Resume slideshow',
      ir_a: 'Go to image', de: 'of', puntos_label: 'Select image'
    },
    fr: {
      saltar: 'Aller au contenu principal',
      nav_inicio: 'Accueil', nav_categorias: 'Catégories', nav_cultura: 'Culture',
      nav_fauna: 'Faune et Flore', nav_festividades: 'Fêtes',
      nav_gastronomia: 'Gastronomie', nav_galeria: 'Galerie',
      saludo_manana: 'Bonjour', saludo_tarde: 'Bon après-midi', saludo_noche: 'Bonsoir',
      bienvenida: 'bienvenue en Colombie',
      hero_titulo: 'La Colombie se ressent, la Colombie se vit',
      hero_texto: 'Découvrez la richesse culturelle, naturelle et gastronomique de l’un des pays les plus divers du monde.',
      galeria_titulo: 'Galerie de la Colombie',
      cap_cultura: 'Culture : couleurs et tradition', cap_fauna: 'Faune : les aras de la jungle',
      cap_fest: 'Fêtes : la Foire des Fleurs', cap_gastro: 'Gastronomie : beignets au chocolat chaud',
      alt_cultura: 'Trois femmes souriantes en robes traditionnelles jaunes, bleues et rouges, avec des fruits sur la tête',
      alt_fauna: 'Deux aras rouges aux ailes bleues et jaunes perchés sur une branche devant un feuillage vert',
      alt_fest: 'Figure géante d’un animal faite de fleurs colorées, en préparation pour un défilé de fleurs',
      alt_gastro: 'Beignets dorés et pains au fromage servis avec des tasses de chocolat chaud sur une table en bois',
      cu_t: 'Culture', cu_1: 'Carnaval de Barranquilla', cu_2: 'Danse et musique traditionnelles', cu_3: 'Art et traditions',
      fa_t: 'Faune et Flore', fa_1: 'Aras', fa_2: 'Forêt amazonienne', fa_3: 'Biodiversité unique',
      fe_t: 'Fêtes', fe_1: 'Carnaval de Barranquilla', fe_2: 'Foire des Fleurs', fe_3: 'Festival Vallenato',
      ga_t: 'Gastronomie', ga_1: 'Bandeja Paisa', ga_2: 'Ajiaco', ga_3: 'Arepas',
      slider_label: 'Galerie de la Colombie', prev: 'Image précédente', next: 'Image suivante',
      pausar: 'Mettre en pause le diaporama', reanudar: 'Reprendre le diaporama',
      ir_a: 'Aller à l’image', de: 'sur', puntos_label: 'Sélectionner une image'
    }
  };

  var IDIOMAS_DISPONIBLES = ['es', 'en', 'fr'];

  // Adaptación cultural: se usa el idioma guardado; si no hay, el del navegador
  function idiomaInicial() {
    var guardado = leerPref('dc-idioma');
    if (guardado && TEXTOS[guardado]) { return guardado; }
    var nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
    return IDIOMAS_DISPONIBLES.indexOf(nav) !== -1 ? nav : 'es';
  }

  var idioma = idiomaInicial();


  /* ==========================================================
     3) MENSAJES PERSONALIZADOS (manipulación del DOM)
     ========================================================== */

  var elSaludo = document.getElementById('saludo');
  var elFecha = document.getElementById('fecha-hoy');
  var botonesIdioma = document.querySelectorAll('.btn-idioma');

  function franjaHoraria(hora) {
    if (hora >= 5 && hora < 12) { return 'saludo_manana'; }
    if (hora >= 12 && hora < 19) { return 'saludo_tarde'; }
    return 'saludo_noche';
  }

  function mostrarSaludo() {
    var t = TEXTOS[idioma];
    var ahora = new Date();
    var clave = franjaHoraria(ahora.getHours());
    elSaludo.textContent = t[clave] + ', ' + t.bienvenida;

    // Fecha con el formato propio de cada idioma
    var fecha = ahora.toLocaleDateString(idioma, {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    elFecha.textContent = fecha.charAt(0).toUpperCase() + fecha.slice(1);

    // Clase por franja: permite cambiar el estilo según el momento del día
    var banda = document.querySelector('.bienvenida');
    banda.classList.remove('saludo_manana', 'saludo_tarde', 'saludo_noche');
    banda.classList.add(clave);
  }

  function traducirPagina() {
    var t = TEXTOS[idioma];

    document.documentElement.lang = idioma;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var clave = el.getAttribute('data-i18n');
      if (t[clave] !== undefined) { el.textContent = t[clave]; }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (img) {
      var clave = img.getAttribute('data-i18n-alt');
      if (t[clave] !== undefined) { img.setAttribute('alt', t[clave]); }
    });

    botonesIdioma.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === idioma ? 'true' : 'false');
    });

    mostrarSaludo();
    actualizarEtiquetasSlider();
  }

  function cambiarIdioma(nuevo) {
    if (!TEXTOS[nuevo]) { return; }
    idioma = nuevo;
    guardarPref('dc-idioma', nuevo);
    traducirPagina();
  }

  botonesIdioma.forEach(function (b) {
    b.addEventListener('click', function () {
      cambiarIdioma(b.getAttribute('data-lang'));
    });
  });


  /* ==========================================================
     1) MENÚ DESPLEGABLE
     - Escritorio: mouseover abre, mouseout cierra
     - Teclado: Enter/Espacio abren, Escape cierra
     - Móvil/táctil: el botón abre y cierra con un toque
     ========================================================== */

  var itemMenu = document.getElementById('item-categorias');
  var btnMenu = document.getElementById('btn-categorias');
  var submenu = document.getElementById('submenu-categorias');
  var temporizadorCierre = null;

  function abrirMenu() {
    clearTimeout(temporizadorCierre);
    itemMenu.classList.add('abierto');
    btnMenu.setAttribute('aria-expanded', 'true');
  }

  function cerrarMenu() {
    clearTimeout(temporizadorCierre);
    itemMenu.classList.remove('abierto');
    btnMenu.setAttribute('aria-expanded', 'false');
  }

  // Pequeño retraso al salir con el mouse para que no parpadee
  function cerrarConRetraso() {
    clearTimeout(temporizadorCierre);
    temporizadorCierre = setTimeout(cerrarMenu, 250);
  }

  // En pantallas táctiles el navegador emula mouseover/mouseout justo después
  // del toque; se ignoran para que no choquen con el clic del botón.
  var ultimoToque = 0;
  function fueToque() { return Date.now() - ultimoToque < 800; }

  itemMenu.addEventListener('touchstart', function () {
    ultimoToque = Date.now();
  }, { passive: true });

  itemMenu.addEventListener('mouseover', function () {
    if (!fueToque()) { abrirMenu(); }
  });
  itemMenu.addEventListener('mouseout', function () {
    if (!fueToque()) { cerrarConRetraso(); }
  });

  btnMenu.addEventListener('click', function () {
    if (itemMenu.classList.contains('abierto')) { cerrarMenu(); } else { abrirMenu(); }
  });

  // Escape cierra y devuelve el foco al botón
  itemMenu.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && itemMenu.classList.contains('abierto')) {
      cerrarMenu();
      btnMenu.focus();
    }
  });

  // Si el foco sale del menú con el teclado, se cierra
  itemMenu.addEventListener('focusout', function (e) {
    if (!itemMenu.contains(e.relatedTarget)) { cerrarMenu(); }
  });

  // Al elegir un enlace del submenú, se cierra
  submenu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { cerrarMenu(); }
  });

  // Clic fuera del menú lo cierra (útil en pantallas táctiles)
  document.addEventListener('click', function (e) {
    if (!itemMenu.contains(e.target)) { cerrarMenu(); }
  });


  /* ==========================================================
     2) SLIDER DE IMÁGENES
     - setInterval cambia la imagen automáticamente cada 4 s
     - Botones anterior / siguiente / pausa, puntos y flechas del teclado
     - Se pausa al pasar el mouse o enfocar con el teclado (WCAG 2.2.2)
     - Con "reducir movimiento" activo no avanza solo
     ========================================================== */

  var INTERVALO_MS = 4000;

  var slider = document.getElementById('slider');
  var contSlides = document.getElementById('slides');
  var slides = Array.prototype.slice.call(document.querySelectorAll('#slides .slide'));
  var controles = document.getElementById('controles');
  var contPuntos = document.getElementById('puntos');
  var contador = document.getElementById('contador');
  var btnPrev = document.getElementById('btn-prev');
  var btnNext = document.getElementById('btn-next');
  var btnPausa = document.getElementById('btn-pausa');

  var actual = 0;
  var temporizador = null;
  var pausadoPorUsuario = reducirMovimiento;   // si prefiere menos movimiento, arranca en pausa
  var puntos = [];

  function crearPuntos() {
    slides.forEach(function (_, i) {
      var p = document.createElement('button');
      p.type = 'button';
      p.className = 'punto';
      p.addEventListener('click', function () { irA(i, true); });
      contPuntos.appendChild(p);
      puntos.push(p);
    });
  }

  function actualizarEtiquetasSlider() {
    if (!slides.length) { return; }
    var t = TEXTOS[idioma];
    slider.setAttribute('aria-label', t.slider_label);
    btnPrev.setAttribute('aria-label', t.prev);
    btnNext.setAttribute('aria-label', t.next);
    contPuntos.setAttribute('aria-label', t.puntos_label);
    btnPausa.setAttribute('aria-label', pausadoPorUsuario ? t.reanudar : t.pausar);
    puntos.forEach(function (p, i) {
      p.setAttribute('aria-label', t.ir_a + ' ' + (i + 1));
    });
    contador.textContent = (actual + 1) + ' ' + t.de + ' ' + slides.length;
  }

  function mostrar(indice) {
    actual = (indice + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      var activa = i === actual;
      s.classList.toggle('activa', activa);
      s.setAttribute('aria-hidden', activa ? 'false' : 'true');
    });
    puntos.forEach(function (p, i) {
      p.classList.toggle('activo', i === actual);
      if (i === actual) { p.setAttribute('aria-current', 'true'); } else { p.removeAttribute('aria-current'); }
    });
    contador.textContent = (actual + 1) + ' ' + TEXTOS[idioma].de + ' ' + slides.length;
  }

  function iniciarAuto() {
    if (temporizador || pausadoPorUsuario || slides.length < 2) { return; }
    temporizador = setInterval(function () { mostrar(actual + 1); }, INTERVALO_MS);
  }

  function detenerAuto() {
    clearInterval(temporizador);
    temporizador = null;
  }

  // Navegación manual: reinicia el reloj para que no cambie justo después
  function irA(indice, manual) {
    mostrar(indice);
    if (manual) { detenerAuto(); iniciarAuto(); }
  }

  function actualizarBotonPausa() {
    var t = TEXTOS[idioma];
    btnPausa.innerHTML = pausadoPorUsuario ? '&#9654;' : '&#10074;&#10074;';
    btnPausa.setAttribute('aria-label', pausadoPorUsuario ? t.reanudar : t.pausar);
    // Si está en pausa, los lectores de pantalla anuncian los cambios
    contSlides.setAttribute('aria-live', pausadoPorUsuario ? 'polite' : 'off');
  }

  function iniciarSlider() {
    if (!slides.length) { return; }

    // Los controles estaban ocultos sin JavaScript
    controles.hidden = false;
    contPuntos.hidden = false;
    contador.hidden = false;

    crearPuntos();
    mostrar(0);
    actualizarBotonPausa();
    iniciarAuto();

    btnPrev.addEventListener('click', function () { irA(actual - 1, true); });
    btnNext.addEventListener('click', function () { irA(actual + 1, true); });

    btnPausa.addEventListener('click', function () {
      pausadoPorUsuario = !pausadoPorUsuario;
      if (pausadoPorUsuario) { detenerAuto(); } else { iniciarAuto(); }
      actualizarBotonPausa();
    });

    // Pausa temporal con mouse y teclado
    slider.addEventListener('mouseover', detenerAuto);
    slider.addEventListener('mouseout', iniciarAuto);
    slider.addEventListener('focusin', detenerAuto);
    slider.addEventListener('focusout', iniciarAuto);

    // Flechas del teclado
    slider.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { irA(actual - 1, true); }
      if (e.key === 'ArrowRight') { irA(actual + 1, true); }
    });

    // Deslizar con el dedo en celulares y tabletas
    var inicioX = null;
    slider.addEventListener('touchstart', function (e) {
      inicioX = e.changedTouches[0].clientX;
    }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (inicioX === null) { return; }
      var dx = e.changedTouches[0].clientX - inicioX;
      if (Math.abs(dx) > 40) { irA(actual + (dx < 0 ? 1 : -1), true); }
      inicioX = null;
    }, { passive: true });

    // Si la pestaña queda en segundo plano, no avanza
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { detenerAuto(); } else { iniciarAuto(); }
    });
  }


  /* ---------- Arranque ---------- */

  iniciarSlider();
  traducirPagina();

})();
