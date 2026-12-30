{
  // ---------- Datos: para cambiar precios, fotos o cortos se edita solo esta parte ----------
  const WHATSAPP = '5493518088662';

  // [ancho, alto, descripción, autor si no es el de la tira]. Las tiras con en: 'tiras-gastro' van en gastronomía. reel: enlace a la publicación; pie: texto del visor si no es una foto; cliente: suma sus publicaciones a la tira.
  const PORTAFOLIO = [
    { id: 'k4os', nombre: 'K4OS', credito: 'Fotos de Nube', autor: 'Nube', fotos: [
      [1200, 800, 'Cuatro cantantes señalan hacia el público'],
      [1200, 800, 'Coreografía en el escenario con pantalla violeta'],
      [1013, 800, 'Cuatro cantantes juntas en ronda'],
      [1200, 800, 'Tres intérpretes de tapado oscuro con luz naranja'],
      [861, 656, 'Baile con camperas rosas en movimiento'],
      [1200, 800, 'Cantante con el micrófono y la mano abierta'],
      [1200, 800, 'Baile con los brazos extendidos bajo luz roja'],
      [1200, 800, 'Las cuatro cantantes con sus micrófonos'],
      [1200, 800, 'El elenco levanta a una intérprete'],
      [1200, 800, 'Baile con camperas verdes'],
      [1500, 999, 'Las cuatro cantantes de perfil entre papelitos'],
      [1200, 800, 'Cantante de campera verde señala hacia arriba'],
      [1500, 999, 'Dos cantantes se miran mientras cantan'],
      [1200, 800, 'Cantante de rosa con el micrófono en la mano'],
      [1200, 800, 'Coreografía con los brazos en alto bajo luz roja'],
      [1500, 999, 'Las cuatro cantantes en la misma nota'],
      [999, 1500, 'Cantante con el brazo en alto junto al pie de micrófono'],
      [911, 958, 'Bailarines de espaldas frente a una ciudad iluminada'],
      [890, 699, 'Dos intérpretes con camperas rosas'],
      [1200, 800, 'Dos cantantes abrazadas comparten la canción'],
      [1200, 800, 'Intérprete con el pelo en movimiento y luz roja'],
      [868, 1066, 'Primer plano de una cantante con el micrófono'] ] },
    { id: 'precaridarks', nombre: 'Precaridarks', credito: 'Fotos de Nube y Chautemps', autor: 'Nube', fotos: [
      [980, 735, 'Persona con maquillaje oscuro hace la V bajo luz roja'],
      [1152, 768, 'DJ frente a su equipo, con lente ojo de pez'],
      [960, 640, 'Primer plano con maquillaje blanco y luz azul', 'Chautemps'],
      [1306, 980, 'Persona con anteojos y labios oscuros señala a cámara'],
      [960, 640, 'Mesa llena de tarjetas en la fiesta'],
      [960, 640, 'Dos personas posan con luz azul y verde', 'Chautemps'],
      [960, 640, 'Retrato de cerca con luz magenta'],
      [980, 735, 'Alguien filma el escenario entre el público'],
      [960, 640, 'Persona con anteojos y pelo azul mira hacia arriba', 'Chautemps'],
      [1500, 1000, 'Dos personas hacen garras bajo luz magenta', 'Enrulados'],
      [1500, 1000, 'Cuatro amigos posan entre murciélagos de papel', 'Enrulados'],
      [980, 735, 'Persona con maquillaje blanco y negro grita con las manos en la cabeza'],
      [1500, 1000, 'Dos feriantes detrás de su mesa de prendas y pines'],
      [768, 512, 'Persona de flequillo mira a cámara con luz violeta', 'Chautemps'],
      [1000, 1500, 'Dos personas abrazadas con los ojos cerrados', 'Enrulados'],
      [1500, 1000, 'Dos ilustradores sonríen detrás de sus dibujos', 'Enrulados'],
      [960, 640, 'Dos personas brindan entre la gente', 'Chautemps'],
      [960, 640, 'Un beso en la mejilla con luz magenta', 'Chautemps'],
      [960, 640, 'Dos personas abrazadas en la pista', 'Chautemps'] ] },
    { id: 'hamburfest', nombre: 'Hamburfest', credito: 'Fotos de Enrulados', autor: 'Enrulados', fotos: [
      [1400, 1050, 'El jurado prueba las hamburguesas del concurso'],
      [1400, 1050, 'Los presentadores con el micrófono en el Salsihambur Fest'],
      [1400, 1050, 'Un cocinero le muestra su hamburguesa al presentador'],
      [1400, 1050, 'Una hamburguesa del concurso llega a la mesa del jurado'],
      [1400, 1050, 'Hamburguesa con lechuga y tomate junto a papas fritas'],
      [1400, 1050, 'Food truck Kansas con comida recién servida en el mostrador'],
      [1400, 1050, 'La banda completa en el escenario'],
      [1400, 1050, 'Percusión y guitarra con luces rojas'],
      [1400, 1050, 'El público reunido al aire libre'] ] },
    { id: 'kamill', nombre: 'Kamill', credito: 'Fotos de Nube', autor: 'Nube', fotos: [
      [758, 1349, 'Cantante grita al micrófono con luz roja'],
      [1200, 900, 'Cantante y guitarrista en vivo'],
      [1200, 900, 'Dos músicos en el escenario'],
      [758, 1349, 'Silueta en el escenario a contraluz'],
      [1200, 900, 'Cantante de perfil en un bar'],
      [900, 1200, 'Cantante de cuerpo entero con la batería detrás'],
      [1500, 1125, 'Silueta delante de un mural de alas fluorescentes'],
      [1500, 1125, 'Primer plano de perfil junto al micrófono'],
      [1500, 1125, 'Cantante aplaude en alto junto al guitarrista'],
      [1125, 1500, 'Cantante en el escenario con un casete gigante en la pantalla'],
      [843, 1500, 'Guitarrista entre humo y luces rojas'],
      [1125, 1500, 'Cantante de perfil con la mano extendida'],
      [1500, 1125, 'Cantante y bajista en el escenario'],
      [1125, 1500, 'Cantante de campera sonríe con el puño en alto'],
      [1125, 1500, 'Cantante en una nota larga con luz roja'],
      [1500, 1125, 'Cantante gesticula frente al micrófono'] ] },
    { id: 'la-vagoneta', nombre: 'La Vagoneta', credito: 'Fotos de Nube', autor: 'Nube', fotos: [
      [1479, 980, 'Cantante con el brazo en alto y su banda detrás'],
      [1479, 980, 'Festejo grupal con dos tortas'],
      [1479, 980, 'La banda toca con luz violeta'],
      [1479, 980, 'Patio con banderines durante el show'] ] },
    { id: 'marcha', nombre: 'Marcha del Día de la Mujer', credito: 'Fotos de Nube', autor: 'Nube', fotos: [
      [1200, 900, 'Una fotógrafa entre banderas en la calle'],
      [1200, 900, 'Humo violeta sobre la multitud'],
      [1200, 900, 'Grupo de mujeres abrazadas en la marcha'],
      [1200, 900, 'Mujeres con remeras rojas sostienen una bandera'] ] },
    { id: 'analogicas', nombre: 'Analógicas', credito: 'Fotos de Chautemps en 35 mm', autor: 'Chautemps', fotos: [
      [1512, 1003, 'Una banda toca de noche contra una pared descascarada'],
      [802, 1210, 'Retrato de dos personas al aire libre'],
      [1512, 1003, 'Guitarrista junto al micrófono'],
      [802, 1210, 'Dos personas de perfil bajo los árboles'] ] },
    { id: 'yvy-chipa', nombre: 'Yvy Chipa Tradicional', credito: 'Fotos de Nube', autor: 'Nube', en: 'tiras-gastro', fotos: [
      [1500, 994, 'Chipas apiladas sobre una tabla de madera'],
      [1500, 994, 'Tres sándwiches de chipa sobre una tabla y un mantel violeta'],
      [1500, 994, 'Chipa con tomate y orégano cortada en porciones'],
      [1500, 994, 'Pila de chipas con cerveza y sándwiches atrás'],
      [1500, 994, 'Sándwich de chipa con queso y tomate, de cerca'],
      [1500, 994, 'Una mano abre una chipa recién cortada'],
      [1500, 994, 'Chipa rellena de jamón y queso, enrollada y cortada'],
      [1500, 994, 'Picada de chipas con cerveza vista desde arriba'],
      [1500, 994, 'Cuatro chipas sobre un mantel violeta'],
      [1500, 994, 'Detalle de una chipa con rodajas de tomate'],
      [993, 1500, 'Sándwiches de chipa con un vaso de cerveza oscura'],
      [1500, 994, 'Sándwiches de chipa con tomate, queso y lechuga'] ] },
    { id: 'maridaje', nombre: 'Maridaje', credito: 'Reels que hicimos para su Instagram y cuadros de uno de ellos', pie: 'Cuadro del reel', cliente: 'maridaje', reel: 'https://www.instagram.com/maridaje_cba/reel/DfSKBaWOyUB/', en: 'tiras-gastro', fotos: [
      [844, 1500, 'Una mano sirve vino tinto en una copa'],
      [844, 1500, 'Copa y botella de vino sobre un mantel negro'],
      [844, 1500, 'Dos copas y una tabla de quesos frente al cartel de Maridaje'],
      [844, 1500, 'El local, con la vitrina de quesos y la pared de vinos'],
      [844, 1500, 'Copa de vino tinto junto a una tabla con quesos y dátiles'] ] },
    { id: 'cafe', nombre: 'Café', credito: 'Fotos de Enrulados', autor: 'Enrulados', en: 'tiras-gastro', fotos: [
      [994, 1500, 'Café con un dibujo en la espuma y una medialuna adelante'],
      [1500, 994, 'Café con un dibujo en la espuma y medialuna, desde arriba'],
      [994, 1500, 'Dibujo en la espuma del café, de cerca'],
      [1500, 994, 'Café, medialuna y una cámara sobre una tela rayada'],
      [994, 1500, 'Café y medialuna sobre una servilleta'],
      [994, 1500, 'Café con palitos de madera y funda de cartón'] ] },
    { id: 'hamburfest-gastro', nombre: 'Hamburfest', credito: 'Fotos de Enrulados', autor: 'Enrulados', en: 'tiras-gastro', fotos: [
      [1400, 1050, 'Hamburguesa con lechuga y tomate junto a papas fritas'],
      [1400, 1050, 'Conos de papas fritas en el mostrador de un food truck'],
      [1400, 1050, 'Papas fritas con salchicha y kétchup'],
      [1400, 1050, 'Pancho acompañado de papas fritas'],
      [1400, 1050, 'Dos conos de papas fritas con kétchup'],
      [1400, 1050, 'Food truck de comida en el festival'],
      [1400, 1050, 'El camión de cerveza y los food trucks'],
      [1400, 1050, 'Food truck Kansas con sus platos en el mostrador'] ] }
  ];

  // cosas: los íconos que muestra la tarjeta
  const EVENTOS = [
    { nombre: 'Básico', precio: 150000, extra: 30000, que: 'Fotografía', cosas: ['foto'] },
    { nombre: 'Completo', precio: 190000, extra: 50000, que: 'Fotografía y video', cosas: ['foto', 'video'] },
    { nombre: 'Pro', precio: 260000, extra: 60000, que: 'Fotografía, video y video resumen', cosas: ['foto', 'video', 'reel'] }
  ];

  // semana: de domingo a sábado. R = reel, P = post, con + son dinámicos. Cada pieza sale 4 veces por mes.
  const REDES = [
    { nombre: 'Económica', precio: 150000, semana: ['', 'R', 'P', '', '', '', ''], rodaje: 'Jornada de rodaje simple, de 1 a 2 horas', previo: [], publicar: 15000 },
    { nombre: 'Simple', precio: 200000, semana: ['', 'R+', 'P', '', 'R', '', ''], rodaje: 'Jornada de rodaje simple, de 2 a 3 horas', previo: [], publicar: 15000 },
    { nombre: 'Estándar', precio: 250000, semana: ['', 'R+', 'P', '', 'P', 'R', ''], rodaje: 'Jornada de rodaje simple, de 2 a 3 horas', previo: ['Estrategia de contenido mensual'], publicar: 15000 },
    { nombre: 'Recomendada', precio: 310000, semana: ['', 'R+', 'P+', 'R', 'P', 'R', ''], rodaje: 'Jornada de rodaje completa, de 3 a 4 horas', previo: ['Estrategia de contenido mensual', 'Investigación de marca y competencia'], publicar: 30000 },
    { nombre: 'Completa', precio: 400000, semana: ['R', 'R+', 'P', 'R+', 'P', 'R', 'P'], rodaje: 'Dos jornadas de rodaje, de 2 a 3 horas cada una', previo: ['Estrategia de contenido mensual', 'Investigación de marca y competencia'], publicar: 30000 },
    { nombre: 'Premium', precio: 460000, semana: ['R', 'R+ P', 'P+', 'R+', 'R', 'R', 'P'], rodaje: 'Dos jornadas de rodaje, de 2 a 3 horas cada una', previo: ['Estrategia de contenido mensual', 'Investigación de marca y competencia'], publicar: 30000 }
  ];
  // la imagen de cada corto es img/corto-{yt}.jpg. Con pronto: true sale como "Próximamente", sin enlace.
  // genero: va debajo del título. roles: una línea por persona. materia y destacados (premios, vistas) van aparte, debajo.
  const CORTOS = [
    { titulo: 'Aquel Carnaval', anio: 2026, pronto: true, genero: 'Melodrama', de: 'Dos amigas, un baile de carnaval en 1970 y un secreto guardado durante años.', roles: ['Chautemps: dirección y montaje.', 'Nube: producción y dirección de fotografía.'], materia: 'Para Montaje II.' },
    { titulo: 'Perdido', anio: 2024, dura: '8 min', yt: 'mxUrxezBTpg', genero: 'Thriller', de: 'Miguel, un joven de clase alta, mata a un nene en un accidente de auto. Pierde todo lo que tiene y el padre de la víctima lo persigue.', roles: ['Chautemps: dirección.'], destacados: ['Seleccionado para la muestra final de Realización Audiovisual I en el Auditorio del Observatorio de la UNC.', 'Más de 26 mil vistas.'] },
    { titulo: 'Cena con su familia', anio: 2023, dura: '1:03', yt: 'fE_P57XdlhA', genero: 'Expresionismo alemán', de: 'Cortominuto inspirado en el expresionismo.', roles: ['Nube: realización completa.'], materia: 'Para Realización Audiovisual I.' },
    { titulo: 'Back to CBA: Mercado Norte', anio: 2026, dura: '5:39', yt: 'jU_WLxrXliE', genero: '', de: 'Segmento de un programa de TV, a partir de una entrevista en el Mercado Norte.', roles: ['Nube: idea, guion, dirección, producción, cámara, arte, montaje y color.', 'Chautemps: conducción, guion técnico y sonido.'], materia: 'Para Producción II y Realización Audiovisual III.' },
    { titulo: 'El primero de muchos', anio: 2025, dura: '4:20', yt: '0GSYAmE0lMg', genero: 'Comedia', de: 'Un mismo espacio se siente distinto según quién lo escucha.', roles: ['Nube: idea, dirección, producción, fotografía, arte y color.', 'Chautemps: guion técnico, sonido, foley y ADR.'], materia: 'Para Sonido II.', destacados: ['Calificado con un 10.'] },
    { titulo: 'Los payasos', anio: 2024, dura: '6:04', yt: 'B2r1jfcF5PU', genero: 'Drama', de: 'Los diálogos de “Los sonámbulos” llevados a una realidad más oscura y payasesca.', roles: ['Nube: fotografía, dirección de actores, casting y color.', 'Chautemps: guion técnico, dirección de sonido y foley.'], materia: 'Para cuatro cátedras.' },
    { titulo: 'Despertate', anio: 2024, dura: '7:27', yt: 'G7H0EUiQQcA', genero: 'Drama', de: 'Sobre el desfinanciamiento de la universidad pública.', roles: ['Nube: realización completa.'], materia: 'Para Montaje I.' },
    { titulo: 'Sombras y Recuerdos', anio: 2023, dura: '9:33', yt: 'Y6zlwP9ojd4', genero: 'Drama', de: 'Dos hermanos espíritus esperan ir al cielo atrapados en una casa, hasta que uno desaparece.', roles: ['Chautemps: ayudante de dirección y edición.'] },
    { titulo: 'Dame Espacio', anio: 2023, dura: '7:39', yt: '7RI-np49Idk', genero: 'Thriller', de: 'Un fan obsesionado acosa a una influencer con claustrofobia.', roles: ['Chautemps: sonido y edición.'] },
    { titulo: 'Locos sueltos', anio: 2023, dura: '1:32', yt: 'Hkib_FA38X4', genero: 'Suspenso', de: 'Una historia con cámara fija y mucha profundidad, en un lugar abandonado.', roles: ['Nube: fotografía, dirección de actores, casting y color.'], materia: 'Para Realización Audiovisual I y Fotografía I.' },
  ];
  // Lo que puede llevar una cobertura: [nombre, emoji para el mensaje de WhatsApp]
  const COSAS = { foto: ['Fotografía', '📷'], video: ['Video', '🎥'], reel: ['Video resumen', '🎬'], redes: ['Videos para redes sociales', '📱'] };
  const APARTE = 'redes'; // va separado de la cobertura

  // Qué estudiamos: [área, ícono, qué aprendimos, materias del plan de estudios]
  const HABILIDADES = [
    ['Dirección', 'direccion', 'Pensar la puesta en escena, planificar el rodaje y trabajar con actores.', 'Realización Audiovisual I, II y III, Dirección de Actores'],
    ['Guion', 'guion', 'Encontrar la historia y ordenarla para que se entienda y enganche.', 'Guion I y II, Narrativa Audiovisual'],
    ['Producción', 'produccion', 'Organizar equipo, tiempos y locaciones para que el rodaje salga.', 'Producción I y II'],
    ['Fotografía', 'foto', 'Manejar luz, encuadre y lentes. Chautemps es ayudante de cátedra en Fotografía I.', 'Fotografía I y II'],
    ['Sonido', 'sonido', 'Grabar sonido directo y crear foley. Sacamos un 10 con el corto de Sonido II.', 'Sonido I y II'],
    ['Montaje', 'montaje', 'Darle ritmo al material y terminarlo, con corte y color.', 'Montaje I y II, Técnica de Registro y Postproducción'],
    ['Dirección de arte', 'arte', 'Elegir paleta, vestuario y objetos que cuenten lo mismo que la escena.', 'Dirección de Arte'],
    ['Gráfica y animación', 'animacion', 'Sumar títulos, placas y movimiento a un video.', 'Elementos de Gráfica y Animación']
  ];

  // Solo piezas ya publicadas en la cuenta del cliente: [descripción, enlace a la publicación]. La imagen es img/publicado-{id}-1.jpg, 2 y 3. Con true al final va sin imagen
  const CLIENTES = {
    'amancay': { nombre: 'Casa Amancay', piezas: [
      ['¿De dónde viene lo que vestimos?', 'https://www.instagram.com/casa.amancay.artesanal/reel/DhTTXxLNqaD/'],
      ['Detrás de cada pieza', 'https://www.instagram.com/casa.amancay.artesanal/reel/DhBU2RRhURW/'],
      ['Regalos hechos a mano', 'https://www.instagram.com/casa.amancay.artesanal/reel/Dgvpyf0hbR_/'] ] },
    'la-recta': { nombre: 'Talleres La Recta', piezas: [
      ['Una pasión de verdad', 'https://www.instagram.com/tallereslarecta/reel/DehvXNOPjK-/'],
      ['Fútbol femenino', 'https://www.instagram.com/tallereslarecta/reel/De0GOaSRRqk/'],
      ['El juego como aprendizaje', 'https://www.instagram.com/tallereslarecta/reel/Dfhsy1sRcX6/'] ] },
    'anguiru': { nombre: 'Complejo Anguirú', piezas: [
      ['Unos días lejos de la rutina', 'https://www.instagram.com/complejo.anguiru/reel/Db9F3revaXK/'],
      ['Casona para compartir', 'https://www.instagram.com/complejo.anguiru/p/Dcehl5ImXUq/'],
      ['Cabaña para dos', 'https://www.instagram.com/complejo.anguiru/p/DcBin3amTdq/'] ] },
    'maridaje': { nombre: 'Maridaje', piezas: [
      ['Reel del 18 de noviembre', 'https://www.instagram.com/maridaje_cba/reel/Df4yfCaRnh1/'],
      ['Reel del 9 de noviembre', 'https://www.instagram.com/maridaje_cba/reel/DfhasBqxCvv/'],
      ['Reel del 3 de noviembre', 'https://www.instagram.com/maridaje_cba/reel/DfSKBaWOyUB/'] ] }
  };

  // Las piezas que se arrastran a la semana
  const PIEZAS = [
    ['R', 'video vertical con cortes, música y subtítulos simples.'],
    ['R+', 'video vertical con transiciones, ritmo, ganchos y diseño de sonido.'],
    ['P', 'una publicación con imagen fija.'],
    ['P+', 'una publicación con movimiento.']
  ];
  // [clave, nombre, explicación]
  const EXTRAS = [
    ['estrategia', 'Estrategia de contenido mensual', 'Qué comunicar cada mes y para qué.'],
    ['marca', 'Investigación de marca y competencia', 'Cómo se muestra tu marca y qué hacen otras parecidas.'],
    ['captions', 'Captions y portadas para reels', 'El texto que acompaña cada reel y la portada con la que se ve en tu perfil.'],
    ['publicar', 'Programar y publicar', 'Subimos el contenido por vos.']
  ];
  const PREVIOS = EXTRAS.slice(0, 2);
  // ---------- Fin de los datos ----------

  const $ = id => document.getElementById(id);
  const todos = s => [...document.querySelectorAll(s)];
  const pesos = n => '$' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');
  const pieza = id => `<svg class="pieza" aria-hidden="true"><use href="#${id}"/></svg>`;
  const suave = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const wa = m => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;

  // Secciones: se muestra una por vez, según el # de la dirección
  const PARTES = ['fotografia', 'gastronomia', 'contenido', 'cortos'];
  const DENTRO = { nosotros: 'inicio', consulta: 'eventos', planes: 'eventos', 'a-medida': 'redes', universidad: 'formacion' };
  const ir = (id, foco) => {
    const parte = id === 'portafolio' ? 'fotografia' : PARTES.includes(id) ? id : '';
    const v = parte ? 'portafolio' : DENTRO[id] || id;
    const vistas = todos('.vista'), nueva = vistas.find(x => x.dataset.vista === v);
    if (!nueva) return ir('inicio');
    const cambio = !nueva.classList.contains('activa');
    vistas.forEach(x => x.classList.toggle('activa', x === nueva));
    if (parte) PARTES.forEach(p => $(p).classList.toggle('activa', p === parte));
    todos('nav a, .partes a').forEach(a => a.setAttribute('aria-current', [`#${v === 'inicio' ? 'nosotros' : v}`, `#${parte}`].includes(a.getAttribute('href'))));
    const destino = DENTRO[id] && $(id);
    if (cambio) scrollTo({ top: 0, behavior: 'instant' });
    if (destino) { if (!cambio || destino.getBoundingClientRect().top > innerHeight * .5) destino.scrollIntoView({ behavior: cambio ? 'instant' : suave() }); }
    else if (!cambio) scrollTo({ top: 0, behavior: suave() });
    const h = (destino || nueva).querySelector('h1, h2, h3');
    if (foco && h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    try { if (location.hash !== a.hash) history.pushState(null, '', a.hash); } catch {}
    ir(a.hash.slice(1), true);
  });
  addEventListener('popstate', () => ir(location.hash.slice(1) || 'inicio'));

  // Una publicación de un cliente: la imagen lleva a su cuenta
  const publicada = id => ([t, url, sinImagen], j) => { const c = CLIENTES[id], ig = url.includes('instagram'); return `<a href="${url}" aria-label="${c.nombre}: ${t}. Ver en ${ig ? 'Instagram' : 'TikTok'}" title="${t}">${sinImagen ? `<span class="sin-imagen">${t}</span>` : `<img src="img/publicado-${id}-${j + 1}.jpg" width="640" height="800" loading="lazy" alt="">`}<svg class="ico" aria-hidden="true"><use href="#${ig ? 'ig' : 'tt'}"/></svg></a>`; };

  // Portafolio
  const tira = (p, i) => `
    <div class="rollo">
      <div class="ancho rotulo">
        <div><h3>${p.nombre}</h3><p>${p.credito}</p></div>
        <div class="flechas">${p.reel ? `<a href="${p.reel}" aria-label="Ver el reel de ${p.nombre} en Instagram" title="Ver el reel en Instagram"><svg class="ico" aria-hidden="true"><use href="#ig"/></svg></a>` : ''}<button type="button" data-ir="-1" aria-label="Fotos anteriores de ${p.nombre}">‹</button><button type="button" data-ir="1" aria-label="Más fotos de ${p.nombre}">›</button></div>
      </div>
      <div class="tira" tabindex="0" role="region" aria-label="Fotos de ${p.nombre}"><ul>${p.cliente ? CLIENTES[p.cliente].piezas.map(publicada(p.cliente)).map(x => `<li>${x}</li>`).join('') : ''}${p.fotos.map(([w, h, alt], j) =>
        `<li><button type="button" data-p="${i}" data-f="${j}"><img src="img/${p.id}-${j + 1}.jpg" width="${w}" height="${h}" loading="lazy" alt="${alt}"></button></li>`).join('')}</ul></div>
    </div>`;
  const ZONAS = ['tiras', 'tiras-gastro'];
  ZONAS.forEach(z => { $(z).innerHTML = PORTAFOLIO.map((p, i) => (p.en || 'tiras') === z ? tira(p, i) : '').join(''); });

  // Visor de fotos
  const correr = (tira, d) => tira.scrollBy({ left: d * tira.clientWidth * .7, behavior: suave() });
  let lista = [], pos = 0;
  const mostrar = i => {
    pos = (i + lista.length) % lista.length;
    const x = lista[pos];
    $('visor-img').src = x.src; $('visor-img').alt = x.alt;
    $('visor-txt').textContent = `${x.txt}. ${pos + 1} de ${lista.length}`;
  };
  const abrirLista = (l, i) => { lista = l; $('visor').showModal(); mostrar(i); };
  const abrir = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.ir) return correr(b.closest('.rollo').querySelector('.tira'), +b.dataset.ir);
    const p = PORTAFOLIO[+b.dataset.p];
    abrirLista(p.fotos.map(([, , alt, autor], j) => ({ src: `img/${p.id}-${j + 1}.jpg`, alt, txt: `${p.nombre}. ${p.pie || `Foto de ${autor || p.autor}`}` })), +b.dataset.f);
  };
  const flechas = e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key], tira = e.target.closest('.tira');
    if (d && tira) { e.preventDefault(); correr(tira, d); }
  };
  ZONAS.forEach(z => { $(z).addEventListener('click', abrir); $(z).addEventListener('keydown', flechas); });
  // Formación: tira del set de TV
  const SET = ['El set armado, visto desde atrás de las cámaras', 'Una persona mira las luces junto al set', 'Monitor de la cámara 2 con el cuadro de la torta', 'Cámara de estudio', 'Micrófono en primer plano y el control detrás', 'Botonera del switcher', 'Monitores y consola en la sala de control', 'El control visto a través del vidrio', 'Preparación de los micrófonos en la mesa', 'Luces del estudio', 'Estrellas y guirnaldas de la escenografía', 'Pintura de una torta sobre un caballete'];
  $('tira-set').innerHTML = `<div class="tira" tabindex="0" role="region" aria-label="Fotos del set de TV"><ul>${SET.map((alt, j) => `<li><button type="button" data-f="${j}"><img src="img/set-tv-${j + 1}.jpg" width="1400" height="788" loading="lazy" alt="${alt}"></button></li>`).join('')}</ul></div>`;
  $('tira-set').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) abrirLista(SET.map((alt, j) => ({ src: `img/set-tv-${j + 1}.jpg`, alt, txt: 'En un set de TV' })), +b.dataset.f);
  });
  $('tira-set').addEventListener('keydown', flechas);
  $('v-ant').addEventListener('click', () => mostrar(pos - 1));
  $('v-sig').addEventListener('click', () => mostrar(pos + 1));
  $('v-cerrar').addEventListener('click', () => $('visor').close());
  $('visor').addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') mostrar(pos - 1);
    if (e.key === 'ArrowRight') mostrar(pos + 1);
  });

  // Lo publicado para cada cliente: cada imagen lleva a la publicación
  todos('[data-cliente]').forEach(caja => {
    const id = caja.dataset.cliente;
    caja.innerHTML = CLIENTES[id].piezas.map(publicada(id)).join('');
  });

  // Eventos: el plan, las horas y la fecha arman un solo mensaje
  const horas = $('horas');
  const leer = () => Math.min(12, Math.max(2, Math.round(+horas.value) || 2));
  $('lista-planes').innerHTML = EVENTOS.map((p, i) => `<label class="plan"><input type="radio" name="plan" id="plan-${i}" value="${i}"><span class="cosas">${p.cosas.map(pieza).join('')}</span><span><b>${p.nombre}</b>${p.que}. Hora extra ${pesos(p.extra)}.</span><span class="precio" id="precio-${i}"></span></label>`).join('');
  const TIPOS = Object.keys(COSAS);
  const dibujo = c => pieza(c === APARTE ? 'redes-v' : c);
  const nombre = c => COSAS[c][0] + (c === APARTE ? ' (aparte)' : '');
  const ficha = (c, i, que = '') => `<label class="ficha"><input type="checkbox" id="incluye-${i}">${dibujo(c)}<span>${COSAS[c][0]}${que}</span></label>`;
  $('incluye').innerHTML = TIPOS.map((c, i) => c === APARTE ? '' : ficha(c, i)).join('');
  $('aparte').innerHTML = ficha(APARTE, TIPOS.indexOf(APARTE), '<small>Van aparte de la cobertura, en vertical y para tus redes.</small>');
  let antes = [];
  const armar = () => {
    const h = leer(), v = ($('form').querySelector('[name=plan]:checked') || {}).value, medida = v === 'm';
    EVENTOS.forEach((p, i) => { $('precio-' + i).innerHTML = `${pesos(p.precio + (h - 2) * p.extra)}<small>${h} horas</small>`; });
    $('horas-n').textContent = `${h} horas`;
    horas.setAttribute('aria-valuetext', `${h} horas`);
    horas.style.setProperty('--lleno', `${(h - 2) * 10}%`);
    const lleva = medida ? TIPOS.filter((_, i) => $('incluye-' + i).checked) : v ? EVENTOS[v].cosas : [];
    const f = $('fecha').value, lugar = $('lugar').value.trim(), pedido = $('pedido').value.trim();
    const saludo = `Hola, Enrulados. ${medida ? 'Quiero un plan a medida para un evento' : v ? `Quiero consultar por el plan ${EVENTOS[v].nombre} para un evento` : 'Quiero consultar por la cobertura de un evento'}${lleva.length ? ' con:' : '.'}`;
    const datos = [medida && pedido && `También necesito: ${pedido}`, `Duración: ${h} horas`, f && `Fecha: ${f.split('-').reverse().join('/')}`, lugar && `Lugar: ${lugar}`].filter(Boolean).join('\n');
    $('enviar').href = wa([saludo, ...lleva.map(c => `${COSAS[c][1]} ${nombre(c)}`)].join('\n') + `\n\n${datos}`);
    // En la vista previa van los mismos íconos que se tocan
    const texto = t => { const p = document.createElement('p'); p.textContent = t; return p; };
    const fila = document.createElement('div');
    fila.className = 'lleva';
    fila.innerHTML = lleva.map(c => `<span data-c="${c}"${antes.includes(c) ? '' : ' class="nuevo"'}>${dibujo(c)}${nombre(c)}</span>`).join('')
      || (medida ? '<span class="hueco">Tocá un ícono y aparece acá</span>' : '');
    $('previa').replaceChildren(texto(saludo), ...(fila.innerHTML ? [fila] : []), texto(datos));
    antes = lleva;
  };
  // El ícono viaja desde la ficha hasta el mensaje
  const volar = (ficha, c) => {
    const llega = $('previa').querySelector(`[data-c=${c}] .pieza`);
    if (!llega || suave() === 'auto') return;
    const a = ficha.querySelector('.pieza').getBoundingClientRect(), b = llega.getBoundingClientRect();
    const copia = ficha.querySelector('.pieza').cloneNode(true);
    copia.classList.add('viaja');
    Object.assign(copia.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px' });
    document.body.append(copia);
    copia.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${b.width / a.width})` }], { duration: 420, easing: 'cubic-bezier(.3, .1, .2, 1)' }).finished.finally(() => copia.remove());
  };
  const sumar = d => { horas.value = Math.min(12, Math.max(2, leer() + d)); horas.dispatchEvent(new Event('input', { bubbles: true })); };
  $('menos').addEventListener('click', () => sumar(-1));
  $('mas').addEventListener('click', () => sumar(1));
  $('form').addEventListener('input', e => {
    const x = e.target, i = +x.id.split('-')[1];
    if (x.id === 'pedido' || x.id.startsWith('incluye-') || (x === horas && !$('form').querySelector('[name=plan]:checked'))) $('plan-m').checked = true;
    else if (x.name === 'plan' && x.value !== 'm') TIPOS.forEach((_, j) => { $('incluye-' + j).checked = false; });
    armar();
    if (x.id.startsWith('incluye-') && x.checked) volar(x.closest('.ficha'), TIPOS[i]);
  });
  $('form').addEventListener('submit', e => e.preventDefault());
  armar();

  // Redes: un paquete llena la semana y los íconos se arrastran a los días
  const DIAS = [['Dom', 'ingo'], ['Lun', 'es'], ['Mar', 'tes'], ['Mié', 'rcoles'], ['Jue', 'ves'], ['Vie', 'rnes'], ['Sáb', 'ado']];
  const dia = i => DIAS[i].join('');
  const NOMBRES = { 'R': 'Reel básico', 'R+': 'Reel dinámico', 'P': 'Post estático', 'P+': 'Post dinámico' };
  const TOPE = 3;
  const cuenta = (n, s) => `${n} ${s}${n === 1 ? '' : 's'}`;
  const plural = (n, s) => `${n} ${NOMBRES[s].toLowerCase().split(' ').map(x => x + 's').join(' ')}`;
  const salida = s => `<span class="salida${s[1] ? ' mas' : ''}" aria-hidden="true">${pieza(s[0] === 'R' ? 'reel' : 'post')}</span>`;
  const AYUDA = 'Arrastrá un ícono al día que quieras. También podés tocar el ícono y después el día. Para sacarlo, tocalo o arrastralo afuera.';
  let mia = [], elegida = '', base = 0;

  const abrirPaquete = n => {
    base = n;
    mia = DIAS.map((_, i) => n < 0 ? [] : REDES[n].semana[i].split(' ').filter(Boolean));
    PREVIOS.forEach(([c, t]) => { $('extra-' + c).checked = n >= 0 && REDES[n].previo.includes(t); });
    pintar();
  };
  const sinCambios = () => base >= 0
    && REDES[base].semana.every((s, i) => s.split(' ').filter(Boolean).sort().join() === [...mia[i]].sort().join())
    && PREVIOS.every(([c, t]) => $('extra-' + c).checked === REDES[base].previo.includes(t));

  const pintar = aviso => {
    const p = REDES[base], igual = sinCambios(), todas = mia.flat(), publicar = $('extra-publicar').checked, captions = $('extra-captions').checked;
    const reels = todas.filter(s => s[0] === 'R').length * 4, posts = todas.length * 4 - reels;
    const mes = [reels && cuenta(reels, 'reel'), posts && cuenta(posts, 'post')].filter(Boolean);
    todos('[data-n]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === base));
    $('mi-nombre').textContent = !p ? 'Tu propio plan' : p.nombre + (igual ? '' : ', con tus cambios');
    $('mi-semana').innerHTML = mia.map((l, i) => `<li><b>${DIAS[i][0]}<span class="resto">${DIAS[i][1]}</span></b><div>${l.map((s, j) => `<button type="button" class="sacar" data-s="${s}" data-i="${i}" data-j="${j}" aria-label="Sacar ${NOMBRES[s].toLowerCase()} del ${dia(i).toLowerCase()}">${salida(s)}</button>`).join('')}${l.length < TOPE ? `<button type="button" class="poner" data-i="${i}" aria-label="Agregar ${elegida ? NOMBRES[elegida].toLowerCase() + ' ' : ''}el ${dia(i).toLowerCase()}"></button>` : ''}</div></li>`).join('');
    $('bandeja').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === elegida));
    $('planner').classList.toggle('eligiendo', !!elegida);
    $('aviso').textContent = aviso || (elegida ? `${NOMBRES[elegida]}: ${PIEZAS.find(x => x[0] === elegida)[1]} Tocá el día donde lo querés.` : AYUDA);

    $('mi-cuenta').innerHTML = mes.join('<br>') || 'Tu semana está vacía';
    $('mi-lista').innerHTML = [
      ...['R', 'R+', 'P', 'P+'].filter(s => todas.includes(s)).map(s => plural(todas.filter(x => x === s).length * 4, s)),
      ...(reels ? ['Guionado creativo para los reels'] : []),
      ...(igual ? [p.rodaje] : todas.length ? ['Rodaje según lo que armes'] : [])
    ].map(x => `<li>${x}</li>`).join('');
    $('suma-publicar').textContent = igual ? ` Suma ${pesos(p.publicar)} por mes.` : '';
    $('mi-precio').innerHTML = igual ? `<b>${pesos(p.precio + (publicar ? p.publicar : 0))}</b>por mes${publicar ? ', con publicación' : ''}${captions ? '. Captions y portadas, a consultar' : ''}` : '<b>A consultar</b>Te pasamos un presupuesto';

    let m = 'Hola, Enrulados. ';
    if (igual) m += `Quiero consultar por el paquete ${p.nombre} para redes${publicar ? ', con programación y publicación' : ''}.${captions ? ' También quiero captions y portadas para reels.' : ''}`;
    else {
      m += `Quiero armar un plan a medida para redes.${p ? ` Partí del paquete ${p.nombre}.` : ''}`;
      if (mes.length) m += `\n\n${mia.map((l, i) => l.length ? `${dia(i)}: ${l.map(s => NOMBRES[s].toLowerCase()).join(', ')}` : '').filter(Boolean).join('\n')}\n\nPor mes: ${mes.join(' y ')}.`;
      const mas = EXTRAS.filter(([c]) => $('extra-' + c).checked).map(x => x[1].toLowerCase());
      if (mas.length) m += `\nTambién quiero: ${mas.join(', ')}.`;
    }
    const d = $('detalle').value.trim();
    if (d) m += `\n${d}`;
    $('mi-previa').textContent = m;
    $('mandar-plan').href = wa(m);
  };
  const poner = (s, i) => {
    if (mia[i].length >= TOPE) return `El ${dia(i).toLowerCase()} ya tiene ${TOPE} piezas. Sacá una para sumar otra.`;
    mia[i].push(s);
  };

  $('opciones').innerHTML = REDES.map((p, i) => `<button type="button" data-n="${i}">${p.nombre}<span>${pesos(p.precio)}</span></button>`).join('');
  $('bandeja').innerHTML = PIEZAS.map(([s]) => `<button type="button" data-s="${s}">${salida(s)}${NOMBRES[s]}</button>`).join('');
  $('extras').innerHTML = EXTRAS.map(([c, t, que]) => `<label><input type="checkbox" id="extra-${c}"><span><b>${t}</b>${que}${c === 'publicar' ? '<span id="suma-publicar"></span>' : ''}</span></label>`).join('');
  todos('[data-n]').forEach(b => b.addEventListener('click', () => { elegida = ''; abrirPaquete(+b.dataset.n); }));
  $('extras').addEventListener('input', () => pintar());
  $('detalle').addEventListener('input', () => pintar());

  // Arrastrar con mouse o con el dedo
  let vuelo = null, soltado = -999;
  const diaEn = e => { const x = document.elementFromPoint(e.clientX, e.clientY); return x && x.closest('#mi-semana li'); };
  const marcar = li => [...$('mi-semana').children].forEach(x => x.classList.toggle('encima', x === li));
  const terminar = () => { if (vuelo && vuelo.copia) vuelo.copia.remove(); if (vuelo) vuelo.b.classList.remove('volando'); vuelo = null; $('planner').classList.remove('arrastrando'); marcar(); };
  $('planner').addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-s]');
    if (b && !e.button && !vuelo) vuelo = { b, s: b.dataset.s, de: b.dataset.j ? [+b.dataset.i, +b.dataset.j] : null, x: e.clientX, y: e.clientY, id: e.pointerId };
  });
  addEventListener('pointermove', e => {
    if (!vuelo || e.pointerId !== vuelo.id) return;
    if (!vuelo.copia) {
      if (Math.hypot(e.clientX - vuelo.x, e.clientY - vuelo.y) < 6) return;
      vuelo.copia = vuelo.b.querySelector('.salida').cloneNode(true);
      vuelo.copia.classList.add('copia');
      document.body.append(vuelo.copia);
      vuelo.b.classList.add('volando');
      $('planner').classList.add('arrastrando');
    }
    vuelo.copia.style.translate = `${e.clientX}px ${e.clientY}px`;
    marcar(diaEn(e));
  });
  addEventListener('pointerup', e => {
    if (!vuelo || e.pointerId !== vuelo.id) return;
    const { s, de, copia } = vuelo;
    terminar();
    if (!copia) return;
    soltado = e.timeStamp;
    const li = diaEn(e), i = li ? [...$('mi-semana').children].indexOf(li) : -1;
    let aviso;
    if (de && de[0] !== i) { if (i < 0) mia[de[0]].splice(de[1], 1); else if (!(aviso = poner(s, i))) mia[de[0]].splice(de[1], 1); }
    else if (!de && li) aviso = poner(s, i);
    elegida = '';
    pintar(aviso);
  });
  addEventListener('pointercancel', terminar);
  addEventListener('blur', terminar);

  // Tocar, o usar el teclado: primero el ícono, después el día
  $('planner').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || e.timeStamp - soltado < 40) return;
    const i = +b.dataset.i;
    let aviso;
    if (b.closest('#bandeja')) elegida = elegida === b.dataset.s ? '' : b.dataset.s;
    else if (b.dataset.j) mia[i].splice(+b.dataset.j, 1);
    else if (elegida) aviso = poner(elegida, i);
    else aviso = 'Primero tocá uno de los íconos y después el día, o arrastralo directamente.';
    pintar(aviso);
    if (!b.closest('#bandeja')) { const col = $('mi-semana').children[i]; (col.querySelector('.poner') || col.querySelector('button')).focus({ preventScroll: true }); }
  });
  abrirPaquete(REDES.findIndex(p => p.nombre === 'Recomendada'));

  // Formación y cortos
  const verEn = yt => `https://www.youtube.com/watch?v=${yt}`;
  $('habilidades').innerHTML = HABILIDADES.map(([h, icono, que, materias]) => `<li><svg class="linea" aria-hidden="true"><use href="#i-${icono}"/></svg><h3>${h}</h3><p>${que}</p><p class="materias">${materias}</p></li>`).join('');
  $('lista-cortos').innerHTML = CORTOS.map(c => `
    <article class="corto">
      ${c.pronto ? '<div class="cuadro pronto">Próximamente</div>' : `<a class="cuadro" href="${verEn(c.yt)}" tabindex="-1" aria-hidden="true"><img src="img/corto-${c.yt}.jpg" width="720" height="405" loading="lazy" alt=""></a>`}
      <div><h3>${c.titulo}</h3>${c.genero ? `<p class="genero">${c.genero}</p>` : ''}<p>${c.de}</p><p class="roles">${c.roles.map(r => `<span>${r}</span>`).join('')}</p>${c.materia || c.destacados ? `<p class="extra">${[c.materia, ...(c.destacados || [])].filter(Boolean).map(x => `<span>${x}</span>`).join('')}</p>` : ''}</div>
      <div class="dato"><b>${c.anio}</b>${c.pronto ? '' : `<span class="iconos"><a href="${verEn(c.yt)}" aria-label="Ver ${c.titulo} en YouTube" title="Ver ${c.titulo} en YouTube"><svg class="ico" aria-hidden="true"><use href="#yt"/></svg></a></span><span>${c.dura}</span>`}</div>
    </article>`).join('');

  if (location.hash) ir(location.hash.slice(1));
}
