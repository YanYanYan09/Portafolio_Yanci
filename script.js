// AOS — Animaciones al hacer scroll

if (typeof AOS !== 'undefined') {
  AOS.init({
    once: true,
    offset: 60,
    easing: 'ease-out-cubic',
  });
}

// NAVEGACIÓN

const menuBtn   = document.getElementById('menuBtn');
const navLinks  = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.classList.remove('open');
    });
  });
}

// MODAL DE CONTACTO

const contactOverlay = document.getElementById('contactOverlay');
const contactClose   = document.getElementById('contactClose');
const contactForm    = document.getElementById('contactForm');
const formSuccess    = document.getElementById('formSuccess');

function openContact(e) {
  if (e) e.preventDefault();
  if (!contactOverlay) return;
  contactOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeContact() {
  if (!contactOverlay) return;
  contactOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.navContactBtn').forEach(btn => {
  btn.addEventListener('click', openContact);
});

if (contactClose) contactClose.addEventListener('click', closeContact);

if (contactOverlay) {
  contactOverlay.addEventListener('click', e => {
    if (e.target === contactOverlay) closeContact();
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeContact();
});

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.formSubmit');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

    try {
      const data = new FormData(contactForm);
      const res  = await fetch(contactForm.action, {
        method:  'POST',
        body:    data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        contactForm.reset();
        if (formSuccess) {
          formSuccess.style.display = 'flex';
          setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
        }
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar mensaje';
        btn.disabled = false;
      } else {
        throw new Error('Error al enviar');
      }
    } catch {
      btn.innerHTML = '❌ Inténtalo de nuevo';
      btn.disabled = false;
    }
  });
}

// HERO

const modelo = document.getElementById('modeloImg');

if (modelo) {
  modelo.addEventListener('mouseover', () => { modelo.src = 'assets/YO_2.png'; });
  modelo.addEventListener('mouseout',  () => { modelo.src = 'assets/YO_1.png'; });
}

//GALERÍA

const scGrid = document.getElementById('scGrid');
if (!scGrid) throw new Error('scGrid no encontrado');

const proyectos = [
  {
    id: 1,
    nombre: "Botella A-T0xic",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelado y texturizado logo A-T0xic en Blender",
    año: "2025",
    tipo:"video",
    preview:"Proyectos/modelado/M1.mp4",
    thumb:"Proyectos/modelado/thumb1.png",
  },
  {
    id: 2,
    nombre: "Mascota de la Universidad",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Cisco, bajo concurso, clasifico entre los 5 primeros",
    año: "2025",
    img: "Proyectos/modelado/M6.jpg",
    thumb:"Proyectos/modelado/M6.1.jpg",
  },
  {
    id: 3,
    nombre: "Proyecto de Grado",
    ambito: "animacion",
    tag: "Corto animado",
    desc: "Desarrollo de cortometraje 3D con tecnicas hibridas",
    img: "Proyectos/anima/A2.png",
    thumb:"Proyectos/anima/A1.png",
    año: "2026"
  },
  {
    id: 4,
    nombre: "Meet Mat",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Texturizado 3D en Substance Painter de personaje Meet Mat, basado en diseño de @matthewkerr_art",
    img: "Proyectos/modelado/M2.png",
    thumb:"Proyectos/modelado/M2.1.png",
    año: "2024"
  },
    { 
    id: 5,
    nombre: "YIX",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelado y texturizado personaje Yix para videojuego",
    año: "2024",
    img: "Proyectos/modelado/M3.jpg",
    thumb:"Proyectos/modelado/M3.1.png",
  },
  {
    id: 6,
    nombre: "YIX GAME",
    ambito: "interactivo", 
    tag: "Desarrollo Interactivo",
    desc: "Videojuego de aventura realizado en Unity, un ser de otro mundo a invadido la tierra y tienes que derrotarlo",
    año: "2024",
    tipo:"video",
    preview:"Proyectos/juegos/J1.mp4",
    thumb:"Proyectos/juegos/T1.png",
  },
  { 
    id: 7,
    nombre: "YAN",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelado y texturizado Yanci para portafolio",
    año: "2026",
    img: "assets/YO_1.png",
  },
    {
    id: 8,
    nombre: "Whiplash Cover",
    ambito: "concept",
    tag: "Diseño / Concept Art",
    desc: "Edición de fotos para muestra de baile, uso de Photoshop",
    img: "Proyectos/design/D5.2.png",
    thumb:"Proyectos/design/D5.4.png",
    año: "2025"
  },
  {
    id: 9,
    nombre: "Ae-Yan cover",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelo 3D de Yanci inspirado en los modelos de Aespa en Whiplash",
    img: "Proyectos/modelado/M9.jpeg",
    año: "2026",
  },
  {
    id: 10,
    nombre: "Ae-Suni cover",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelo 3D de Suni inspirado en los modelos de Aespa en Whiplash",
    img: "Proyectos/modelado/M10.jpeg",
    año: "2026",
  },
  {
    id: 11,
    nombre: "Ae-Dahi cover",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelo 3D de Dahi inspirado en los modelos de Aespa en Whiplash",
    img: "Proyectos/modelado/M11.jpeg",
    año: "2026",
  },
  {
    id: 12,
    nombre: "Ae-Milky cover",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelo 3D de Milky inspirado en los modelos de Aespa en Whiplash",
    img: "Proyectos/modelado/M12.jpeg",
    año: "2026",
  },
  {
    id: 13,
    nombre: "Enamoradito",
    ambito: "animacion",
    tag: "Corto animado",
    desc: "Animación en Maya de 15 segundos de un corto de 1 minuto",
    año: "2026",
    tipo:"video",
    preview:"Proyectos/anima/A5.mp4",
    thumb:"Proyectos/anima/T5.png",
  },
  {
    id: 14,
    nombre: "Cam",
    ambito: "concept",
    tag: "Diseño / Concept Art",
    desc: "Creación de personaje Cam, conecta con una historia y guion",
    img: "Proyectos/design/D1.1.jpg",
    thumb:"Proyectos/design/D1.2.jpg",
    año: "2023"
  },
  {
    id: 15,
    nombre: "Corto El Mamut",
    ambito: "audiovisual", 
    tag: "Audiovisual",
    desc: "Cortometraje de fotografías, una adaptación de la canción \"El Mamut\" de la banda colombiana Monsieur Periné.",
    año: "2024",
    tipo:"video",
    preview:"Proyectos/audiovisual/V1.mp4",
    thumb:"Proyectos/audiovisual/thumb1.png",
  },
  {
    id: 16,
    nombre: "Ardillita",
    ambito: "animacion",
    tag: "Practica animación",
    desc: "Ardilla bajando entre ramas, realizado en Maya",
    año: "2026",
    tipo:"video",
    preview:"Proyectos/anima/A6.mp4",
    thumb:"Proyectos/anima/T6.png",
  },
  {
    id: 17,
    nombre: "Maggie",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelo inspirado en Maggie de la pelicula Herbie a toda marcha",
    año: "2025",
    img: "Proyectos/modelado/M7.png",
    thumb:"Proyectos/modelado/M7.1.jpg",
  },
  {
    id: 18,
    nombre: "Herbie",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelo inspirado en Herbie de la pelicula Herbie a toda marcha",
    año: "2025",
    img: "Proyectos/modelado/M14.png",
  },
  {
    id: 19,
    nombre: "Diseño Web",
    ambito: "web", 
    tag: "Desarrollo Web",
    desc: "Diseño en Photoshop de interfaz de pagina web de conservas",
    img: "Proyectos/design/D2.png",
    año: "2025"
  },
    {
    id: 20,
    nombre: "Lluvia EPM",
    ambito: "rig-vfx", 
    tag: "Rigging / VFX",
    desc: "Efectos de lluvia y explosión usando Maya y After Effects",
    tipo:"video",
    preview:"Proyectos/vfx/F1.mp4",
    thumb:"Proyectos/vfx/T1.png",
    año: "2025"
  },
    {
    id: 21,
    nombre: "Los Pecados Capitales",
    ambito: "concept",
    tag: "Diseño / Concept Art",
    desc: "Montaje en Photoshop de los 7 pecados capitales con fotos propias",
    img: "Proyectos/design/D4.6.png",
    thumb:"Proyectos/design/D4.1.png",
    año: "2023"
  },
  {
    id: 22,
    nombre: "Maquina Golbert ver.2",
    ambito: "rig-vfx", 
    tag: "Rigging / VFX",
    desc: "Practica de colisiones en Maya",
    tipo:"video",
    preview:"Proyectos/vfx/F2.mp4",
    thumb:"Proyectos/vfx/T2.png",
    año: "2025"
  },
  {
    id: 23,
    nombre: "Carro Tanque",
    ambito: "3d",
    tag: "Modelado / Texturizado",
    desc: "Modelo de carrotanque para videojuego",
    año: "2024",
    img: "Proyectos/modelado/M5.png",
    thumb:"Proyectos/modelado/M15.png",
  },
];

// ── Estado ──
let filtroActivo = 'todos';
let seleccionado = null;

// ── Referencias DOM ──
const scPreview    = document.getElementById('scPreview');
const previewVacio = document.getElementById('previewVacio');
const previewImg   = document.getElementById('previewImg');
const previewTag   = document.getElementById('previewTag');
const previewNombre= document.getElementById('previewNombre');
const previewDesc  = document.getElementById('previewDesc');
const previewLink  = document.getElementById('previewLink');
const filterTabs   = document.getElementById('filterTabs');

// ── Filtrado ──
function getListaFiltrada() {
  return filtroActivo === 'todos'
    ? proyectos
    : proyectos.filter(p => p.ambito === filtroActivo);
}

// ── Render del grid ──
function renderGrid() {
  const lista = getListaFiltrada();

  if (!lista.length) {
    scGrid.innerHTML = `
      <div class="scEmpty">
        <i class="fa-regular fa-folder-open"></i>
        No hay proyectos en este ámbito aún
      </div>`;
    resetPreview();
    return;
  }

  scGrid.innerHTML = lista.map(p => `
    <div class="scThumb ${seleccionado === p.id ? 'active' : ''}"
         data-id="${p.id}"
         role="button"
         tabindex="0"
         aria-label="${p.nombre}">
      ${p.thumb || p.img
        ? `<img src="${p.thumb || p.img}" alt="${p.nombre}" loading="lazy">`
        : `<div class="scThumbPlaceholder">
            <i class="fa-regular fa-image"></i>
            <span>${p.nombre}</span>
          </div>`
      }
      <div class="scThumbLabel">${p.nombre}</div>
    </div>
  `).join('');

  // Eventos de click y teclado
  scGrid.querySelectorAll('.scThumb').forEach(el => {
    lightbox.classList.remove("open");
    el.addEventListener('click', () => selectProyecto(parseInt(el.dataset.id)));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectProyecto(parseInt(el.dataset.id));
      }
    });
  });

  // Si el seleccionado desapareció con el filtro, resetear
  if (seleccionado && !lista.find(p => p.id === seleccionado)) {
    resetPreview();
  }
}

// ── Seleccionar proyecto → cargar preview ──
function selectProyecto(id) {
  seleccionado = id;
  const p = proyectos.find(x => x.id === id);
  if (!p) return;
  if (previewVacio) previewVacio.style.display = 'none';

  // Limpiar img previa y meter la nueva
  const imgAnterior = previewImg.querySelector('img');
  if (imgAnterior) imgAnterior.remove();

  previewImg.innerHTML = "";

if (p.tipo === "video") {

  const video = document.createElement("video");
  video.src = p.preview;
  video.autoplay = true;
  video.loop = true;
  video.muted = true;
  video.controls = true;

  previewImg.appendChild(video);

} else if (p.img) {

  const img = document.createElement("img");
  img.src = p.img;
  img.alt = p.nombre;

  previewImg.appendChild(img);

} else {

  if (previewVacio) {
    previewVacio.style.display = 'flex';
    previewVacio.querySelector('span').textContent = p.nombre;
  }

}

  previewTag.textContent    = `${p.tag} · ${p.año}`;
  previewNombre.textContent = p.nombre;
  previewDesc.textContent   = p.desc;

  previewLink.href = "#";
  previewLink.style.display = 'inline-flex';

  scPreview.classList.add('highlighted');

  renderGrid();
}
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

document.addEventListener("click", (e) => {

  const img = e.target.closest(".previewImgWrap img");

  if(img){

    lightboxImg.src = img.src;

    lightbox.classList.add("open");
  }

});

lightbox.addEventListener("click", (e) => {

  if(
    e.target === lightbox ||
    e.target.classList.contains("lightboxClose")
  ){
    lightbox.classList.remove("open");
  }

});
// ── Reset del preview ──
function resetPreview() {
  seleccionado = null;

  const imgEl = previewImg.querySelector('img');
  if (imgEl) imgEl.remove();

  if (previewVacio) {
    previewVacio.style.display = 'flex';
    previewVacio.querySelector('span').textContent = 'Selecciona un proyecto';
  }

  previewTag.textContent    = '—';
  previewNombre.textContent = 'Selecciona un proyecto';
  previewDesc.textContent   = 'Haz clic en cualquier proyecto del grid para ver su detalle aquí.';
  previewLink.style.display = 'none';
  scPreview.classList.remove('highlighted');
}

// ── Filtros ──
filterTabs?.addEventListener('click', e => {
  const tab = e.target.closest('.filtroBtn');
  if (!tab) return;
  document.querySelectorAll('.filtroBtn').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  filtroActivo = tab.dataset.cat;
  seleccionado = null;
  resetPreview();
  renderGrid();
  scGrid.scrollTop = 0;
});

// ── Pre-selección desde URL ──
// Los botones del hero usan: galeria.html?ambito=3d
(function() {
  const params = new URLSearchParams(window.location.search);
  const ambito = params.get('ambito');
  if (!ambito) return;

  const btn = document.querySelector(`.filtroBtn[data-cat="${ambito}"]`);
  if (btn) {
    document.querySelectorAll('.filtroBtn').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    filtroActivo = ambito;
  }
})();

// ── Init ──
renderGrid();
// ── Mensaje "próximamente" ──
document.addEventListener("click", (e) => {
  const btn = e.target.closest("#previewLink");
  if(!btn) return;
  e.preventDefault();
  alert("✨Próximamente estará disponible el proceso completo de este proyecto.");
});




//About
