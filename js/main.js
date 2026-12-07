/* ============================================================
   EDITABLE — Cambia aquí TODOS tus datos. La web se actualiza sola.
   ============================================================ */
const DATA = {
  nombre: "Ismael Apaza Arias",
  iniciales: "IA",
  rol: "Estudiante de Ingeniería de Sistemas",
  rolesTyped: [
    "Estudiante de Ing. de Sistemas",
    "Desarrollador en formación",
    "Apasionado por Linux",
    "Creador de proyectos",
  ],
  bio: "Estudiante de Ingeniería de Sistemas (UNITEPC) de Ivirgarzama, Cochabamba. Ambicioso y en aprendizaje continuo: construyo sistemas de inventario, distribuciones Linux y programas en Python.",
  email: "ismaelapar3@gmail.com",
  telefono: "+591 63363000",
  ubicacion: "Ivirgarzama, Cochabamba, Bolivia",
  disponibilidad: "Lun a Vie · 8:00–14:00",
  redes: [
    ["GitHub", "https://github.com/Ismael23-max"],
    ["WhatsApp", "https://wa.me/59163363000"],
    ["Correo", "mailto:ismaelapar3@gmail.com"],
  ],
  /* Nivel básico declarado por Ismael en Datos.txt (0-100 honesto) */
  habilidades: [
    ["HTML", 65],
    ["CSS", 60],
    ["Python", 60],
    ["C++", 55],
    ["Bash / Scripts", 55],
    ["Linux — terminal básica", 60],
  ],
  grupos: [
    {
      t: "Desarrollo Web",
      icon: "🎨",
      items: ["HTML5", "CSS3", "Páginas responsive", "Este portafolio"],
    },
    {
      t: "Programación",
      icon: "💻",
      items: [
        "Python (consola y Tkinter)",
        "C++ (básico)",
        "Bash / scripts",
        "Lógica y estructuras básicas",
      ],
    },
    {
      t: "Sistemas y herramientas",
      icon: "🐧",
      items: [
        "Linux — terminal básica",
        "Git / GitHub",
        "Docker (proyectos)",
        "Arch Linux / archiso",
      ],
    },
  ],
  proyectos: [
    {
      cat: "backend",
      emoji: "🌾",
      grad: "linear-gradient(135deg,#16a34a,#06b6d4)",
      titulo: "KARDEX Agrícola (monolito)",
      desc: "Sistema web para centros de acopio del Trópico de Cochabamba: registro de entregas por chaco, lotes, movimientos, ventas y conciliación de existencias. Perfiles admin, jefe y productor, con Docker y MySQL.",
      tech: ["FastAPI", "SQLAlchemy", "MySQL", "Docker", "JWT"],
      img: "assets/projects/kardex.jpg",
      demo: "#",
      repo: "https://github.com/Ismael23-max/kardex-agricola",
    },
    {
      cat: "app",
      emoji: "🐧",
      grad: "linear-gradient(135deg,#6366f1,#0ea5e9)",
      titulo: "Creación de una distribución Linux (proyecto ISO)",
      desc: "Proyecto de creación de una distro basada en Arch Linux con archiso: guía por fases, perfiles A/B (dos entornos), dotfiles, scripts de construcción (build.sh) y pruebas en máquina virtual.",
      tech: ["Arch Linux", "archiso", "Bash", "VM"],
      img: "assets/projects/distro.jpg",
      demo: "#",
      repo: "https://github.com/Ismael23-max/distro-linux-iso",
    },
    {
      cat: "app",
      emoji: "🧾",
      grad: "linear-gradient(135deg,#f59e0b,#ef4444)",
      titulo: "Sistema de Registro de Ventas",
      desc: "Programa en Python para registrar ventas (efectivo, tarjeta, transferencia, QR), listarlas y ver el resumen total. Versiones de consola y con interfaz Tkinter.",
      tech: ["Python", "Tkinter", "Consola"],
      img: "assets/projects/registro-ventas.jpg",
      demo: "#",
      repo: "https://github.com/Ismael23-max/sistema-registro-ventas",
    },
    {
      cat: "web",
      emoji: "💼",
      grad: "linear-gradient(135deg,#8b5cf6,#ec4899)",
      titulo: "Portafolio Digital (este sitio)",
      desc: "Portafolio web creado con HTML, CSS y JavaScript: diseño responsive, secciones de proyectos/habilidades/contacto y publicación en GitHub Pages.",
      tech: ["HTML", "CSS", "JavaScript"],
      img: "assets/projects/portafolio.jpg",
      demo: "https://ismael23-max.github.io",
      repo: "https://github.com/Ismael23-max/Ismael23-max.github.io",
    },
  ],
  experiencia: [
    {
      c: "Actualidad",
      t: "Estudiante — Ing. de Sistemas, Universidad UNITEPC",
      d: "Formación universitaria en ingeniería de sistemas. Aprendizaje por proyectos: cada proyecto del portafolio cuenta como experiencia práctica.",
    },
    {
      c: "Proyectos",
      t: "KARDEX Agrícola y sistemas de gestión",
      d: "Participación/creación de un sistema monolito con FastAPI, SQLAlchemy, MySQL y Docker para centros de acopio (versión 2.3.1, 21 pruebas).",
    },
    {
      c: "Proyectos",
      t: "Distribución Linux / proyecto ISO",
      d: "Creación de una distro con archiso: perfiles, dotfiles, scripts Bash de construcción y pruebas en VM.",
    },
  ],
  /* Servicios sugeridos para estudiante — precios a consultar según proyecto */
  servicios: [
    {
      icon: "🌐",
      t: "Páginas web básicas",
      d: "Páginas y portafolios en HTML/CSS/JS (como este sitio). Presupuesto a consultar según el proyecto.",
    },
    {
      icon: "🐍",
      t: "Scripts Python y Bash",
      d: "Programas pequeños de consola, automatización de tareas repetitivas y registros (ventas, inventarios).",
    },
    {
      icon: "🐧",
      t: "Linux básico",
      d: "Instalación/configuración básica de Linux, uso de terminal y personalización del sistema.",
    },
    {
      icon: "🔧",
      t: "Apoyo en proyectos",
      d: "Apoyo en proyectos académicos y personales: estructuras, lógica y puesta en marcha. Precio a consultar.",
    },
  ],
  techMarquee: [
    "HTML5",
    "CSS3",
    "Python",
    "C++",
    "Bash",
    "Linux",
    "Git",
    "GitHub",
    "Docker",
    "FastAPI",
    "MySQL",
    "Arch Linux",
  ],
  infoPersonal: [
    ["Universidad", "UNITEPC — Ing. de Sistemas"],
    ["Ubicación", "Ivirgarzama, Cochabamba"],
    ["Idiomas", "Castellano · Inglés A1 · Quechua"],
    ["Disponibilidad", "Lun–Vie 8:00–14:00"],
  ],
};
const CHECKLIST = [
  [
    "1. Identidad profesional",
    [
      [
        "Nombre completo y rol/título profesional que quieres mostrar",
        "Ej.: «Ana Pérez — Desarrolladora Full-Stack»",
      ],
      [
        "Foto profesional (recortada) o logo/iniciales",
        "JPG/PNG, fondo limpio. Mín. 600×600 px",
      ],
      [
        "Resumen en 2-3 líneas («sobre mí»)",
        "Qué haces, para quién y qué resultado entregas",
      ],
      [
        "Ubicación, idiomas y disponibilidad",
        "Ciudad/país, remoto o presencial, horario",
      ],
      ["CV actualizado en PDF", "≤ 2 páginas. Colócalo en assets/CV.pdf"],
    ],
  ],
  [
    "2. Contacto y redes",
    [
      ["Correo profesional", "El que aparecerá en la web y recibirá mensajes"],
      ["Teléfono / WhatsApp", "Con código de país, ej. +34 600 000 000"],
      [
        "Perfiles: GitHub, LinkedIn, Instagram u otros",
        "Enlaces completos (https://…)",
      ],
      [
        "Formulario real (opcional pero recomendado)",
        "Formspree, Netlify Forms o tu propio backend",
      ],
    ],
  ],
  [
    "3. Habilidades y experiencia",
    [
      [
        "Lista de habilidades con nivel (0-100)",
        "Back/front, herramientas, idiomas, soft skills",
      ],
      ["Experiencia laboral", "Puesto, empresa, fechas y logros medibles"],
      ["Formación y certificaciones", "Título, institución y año"],
      [
        "Testimonios de clientes (opcional)",
        "Nombre, empresa y frase breve con permiso",
      ],
    ],
  ],
  [
    "4. Proyectos (mínimo 3, ideal 6)",
    [
      [
        "Por proyecto: título y descripción breve",
        "Qué problema resuelve y para quién",
      ],
      ["Captura o imagen representativa", "1920×1080 o 1200×800, legible"],
      ["Tecnologías utilizadas", "Ej.: JavaScript, Python, SQL"],
      ["Enlace a demo en vivo", "HTTPS, funcionando sin errores"],
      [
        "Enlace al repositorio (si es público)",
        "GitHub/GitLab. Revisa que no haya contraseñas ni claves",
      ],
    ],
  ],
  [
    "5. Servicios y precios (opcional)",
    [
      [
        "Servicios que ofreces",
        "Web, apps, APIs, automatización, mantenimiento…",
      ],
      ["Precios o rangos «desde»", "Opcional: «presupuesto según proyecto»"],
      ["Proceso de trabajo", "Descubrimiento → diseño → desarrollo → entrega"],
    ],
  ],
  [
    "6. Publicación técnica",
    [
      [
        "Nombre de dominio propio (opcional)",
        "Ej.: tunombre.dev — coste aprox. 10-15 €/año",
      ],
      [
        "Alojamiento / plataforma de despliegue",
        "GitHub Pages, Netlify, Vercel o servidor propio",
      ],
      [
        "Textos legales básicos",
        "Aviso legal y política de privacidad (si hay formulario/cookies)",
      ],
      [
        "Revisión final en móvil y ordenador",
        "Que todo se lea bien y los enlaces funcionen",
      ],
    ],
  ],
];
/* ============ RENDER ============ */
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
$("#heroName").textContent = DATA.nombre;
$("#heroBio").textContent = DATA.bio;
$("#footerName").textContent = DATA.nombre;
$("#aboutName").textContent = DATA.nombre;
$("#aboutRole").textContent = DATA.rol;
$("#avatarInitials").textContent = DATA.iniciales;
document.title = `${DATA.nombre} — ${DATA.rol} | Portafolio`;
$("#socials").innerHTML = DATA.redes
  .map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n} ↗</a>`)
  .join("");
$("#personalInfo").innerHTML = DATA.infoPersonal
  .map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`)
  .join("");
$("#contactInfo").innerHTML = [
  ["Correo", `<a href="mailto:${DATA.email}">${DATA.email}</a>`],
  ["Teléfono / WhatsApp", DATA.telefono],
  ["Ubicación", DATA.ubicacion],
  ["Disponibilidad", DATA.disponibilidad],
]
  .map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`)
  .join("");
$("#marquee").innerHTML = [...DATA.techMarquee, ...DATA.techMarquee]
  .map((t) => `<span>✦ ${t}</span>`)
  .join("");
$("#skillBars").innerHTML = DATA.habilidades
  .map(
    ([n, v]) =>
      `<div class="skill-row"><span>${n}</span><div class="bar"><span data-w="${v}"></span></div><b>${v}%</b></div>`,
  )
  .join("");
$("#skillGroups").innerHTML = DATA.grupos
  .map(
    (g) =>
      `<article class="card reveal"><h3>${g.icon} ${g.t}</h3><div class="tags">${g.items.map((i) => `<span class="tag">${i}</span>`).join("")}</div></article>`,
  )
  .join("");
$("#projectGrid").innerHTML = DATA.proyectos
  .map(
    (p) => `<article class="card project" data-cat="${p.cat}">
  <div class="cover" style="background:${p.grad}">${p.img ? `<img src="${p.img}" alt="Captura real de ${p.titulo}" loading="lazy">` : p.emoji}</div><div class="body"><h3>${p.titulo}</h3><p>${p.desc}</p>
  <div class="tags">${p.tech.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
  <div class="links">${p.demo !== "#" ? `<a href="${p.demo}" target="_blank" rel="noopener">Ver demo ↗</a>` : ""}<a href="${p.repo}" target="_blank" rel="noopener">Ver en GitHub ↗</a></div></div></article>`,
  )
  .join("");
$("#timeline").innerHTML = DATA.experiencia
  .map(
    (e) =>
      `<div class="timeline-item reveal"><time>${e.c}</time><h3>${e.t}</h3><p>${e.d}</p></div>`,
  )
  .join("");
$("#services").innerHTML = DATA.servicios
  .map(
    (s) =>
      `<article class="card reveal"><h3 style="font-size:1.5rem">${s.icon} ${s.t}</h3><p>${s.d}</p></article>`,
  )
  .join("");
/* La sección «Información necesaria» ya no se muestra en la web pública:
   queda solo como archivo interno INFO-NECESARIA.md. Si algún día la
   vuelves a agregar al HTML, este bloque la vuelve a activar solo. */
if ($("#checklist")) {
  const saved = JSON.parse(localStorage.getItem("checklist") || "{}");
  $("#checklist").innerHTML = CHECKLIST.map(
    ([g, items], gi) =>
      `<p class="check-group">${g}</p>` +
      items
        .map(([t, d], ii) => {
          const id = `${gi}-${ii}`;
          return `<label class="check-item"><input type="checkbox" data-id="${id}" ${saved[id] ? "checked" : ""}>
    <span><b>${t}</b><small>${d}</small></span></label>`;
        })
        .join(""),
  ).join("");
  const updateCheck = () => {
    const boxes = $$("#checklist input"),
      done = boxes.filter((b) => b.checked).length;
    $("#checkLabel").textContent =
      `${done} / ${boxes.length} completado (${boxes.length ? Math.round((done / boxes.length) * 100) : 0}%)`;
    $("#checkBar").style.width =
      (boxes.length ? (done / boxes.length) * 100 : 0) + "%";
  };
  $("#checklist").addEventListener("change", (e) => {
    saved[e.target.dataset.id] = e.target.checked;
    localStorage.setItem("checklist", JSON.stringify(saved));
    updateCheck();
  });
  updateCheck();
}
/* ============ INTERACTIVIDAD ============ */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target
        .querySelectorAll?.(".bar span[data-w]")
        .forEach((s) => (s.style.width = s.dataset.w + "%"));
      io.unobserve(e.target);
    }),
  { threshold: 0.15 },
);
$$(".reveal").forEach((el) => io.observe(el));
$$(".count").forEach((el) => {
  const target = +el.dataset.target;
  let n = 0;
  const iv = setInterval(() => {
    n += Math.ceil(target / 40);
    if (n >= target) {
      n = target;
      clearInterval(iv);
    }
    el.textContent = n;
  }, 30);
});
/* Typing */
(function () {
  const el = $("#typed");
  let i = 0,
    j = 0,
    del = false;
  (function tick() {
    const word = DATA.rolesTyped[i];
    el.textContent = del ? word.slice(0, --j) : word.slice(0, ++j);
    let delay = del ? 45 : 85;
    if (!del && j === word.length) {
      del = true;
      delay = 1600;
    } else if (del && j === 0) {
      del = false;
      i = (i + 1) % DATA.rolesTyped.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  })();
})();
/* Filtros */
$("#filters").addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  $$("#filters button").forEach((b) =>
    b.classList.toggle("active", b === e.target),
  );
  $$(".project").forEach((p) =>
    p.classList.toggle(
      "hidden",
      e.target.dataset.filter !== "all" &&
        p.dataset.cat !== e.target.dataset.filter,
    ),
  );
});
/* Menú, scroll, progreso */
$("#menuBtn").onclick = () => {
  const m = $("#menu"),
    o = m.classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", o);
};
$("#menu").addEventListener("click", (e) => {
  if (e.target.tagName === "A") $("#menu").classList.remove("open");
});
addEventListener(
  "scroll",
  () => {
    const h = document.documentElement;
    $("#progress").style.width =
      (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
    $("#toTop").style.display = h.scrollTop > 500 ? "block" : "none";
  },
  { passive: true },
);
$("#toTop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
$$(".nav nav a").forEach((a) =>
  a.addEventListener("click", () => {
    $$(".nav nav a").forEach((x) => x.classList.remove("active"));
    a.classList.add("active");
  }),
);
/* Partículas */
(function () {
  const c = $("#particles"),
    x = c.getContext("2d");
  let W,
    H,
    pts = [];
  const resize = () => {
    W = c.width = innerWidth;
    H = c.height = innerHeight;
    pts = Array.from({ length: Math.min(80, W / 16) }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.4,
    }));
  };
  resize();
  addEventListener("resize", resize);
  (function draw() {
    x.clearRect(0, 0, W, H);
    x.fillStyle = "#818cf8";
    x.strokeStyle = "rgba(99,102,241,.16)";
    pts.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      x.beginPath();
      x.arc(p.x, p.y, p.r, 0, 7);
      x.fill();
    });
    pts.forEach((a, i) =>
      pts.slice(i + 1).forEach((b) => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          x.beginPath();
          x.moveTo(a.x, a.y);
          x.lineTo(b.x, b.y);
          x.stroke();
        }
      }),
    );
    requestAnimationFrame(draw);
  })();
})();
/* Formulario → abre el correo del visitante con el mensaje listo */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target),
    msg = $("#formMsg");
  if (
    !f.get("nombre") ||
    !/.+@.+\..+/.test(f.get("email")) ||
    !f.get("mensaje")
  ) {
    msg.className = "form-msg err";
    msg.textContent = "⚠️ Completa nombre, correo válido y mensaje.";
    return;
  }
  const asunto = encodeURIComponent(
    f.get("asunto") || "Nuevo proyecto desde tu portafolio",
  );
  const cuerpo = encodeURIComponent(
    `Hola ${DATA.nombre},\n\n${f.get("mensaje")}\n\n— ${f.get("nombre")} (${f.get("email")})`,
  );
  msg.className = "form-msg ok";
  msg.textContent = "✅ Abriendo tu correo con el mensaje listo…";
  location.href = `mailto:${DATA.email}?subject=${asunto}&body=${cuerpo}`;
});
$("#year").textContent = new Date().getFullYear();
