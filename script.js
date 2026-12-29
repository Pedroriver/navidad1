 // ====== PON AQUÍ TUS FOTOS Y VIDEOS ======
// Guarda tus archivos en las carpetas "fotos" y "videos",
// y escribe el nombre exacto y el título de cada uno.
const elementos = [
  { tipo: "foto",  archivo: "fotos/octubre5.jpg",   titulo: "Mi primera foto" },
  { tipo: "foto",  archivo: "fotos/octubre6.jpg",   titulo: "Un día especial" },
  { tipo: "foto",  archivo: "fotos/pedro1.jpeg",    titulo: "Paseo de fin de semana" },
  { tipo: "foto",  archivo: "fotos/octubre9.jpeg",  titulo: "Paseo" },
  { tipo: "foto",  archivo: "fotos/mama2.jpg",      titulo: "Paseo de fin" },
  { tipo: "foto",  archivo: "fotos/isaac5.jpeg",    titulo: "Posada" },
  { tipo: "foto",  archivo: "fotos/isaac2.jpeg",    titulo: "Posada" },
  { tipo: "foto",  archivo: "fotos/pap1.jpeg",      titulo: "iglesia" },
   { tipo: "foto",  archivo: "fotos/pedro3.jpeg",      titulo: "navidad" },
  { tipo: "foto",  archivo: "fotos/navidad5.jpeg",      titulo: "navidad" },
 { tipo: "foto",  archivo: "fotos/navidad6.jpeg",      titulo: "navidad" },
  { tipo: "foto",  archivo: "fotos/navidad10.jpeg",      titulo: "navidad" },
 { tipo: "foto",  archivo: "fotos/navidad11.jpeg",      titulo: "navidad" },
  { tipo: "foto",  archivo: "fotos/navidad12.jpeg",      titulo: "paseo" },
 { tipo: "video", archivo: "video/isaac1.mp4",    titulo: "diploma" },
  { tipo: "video", archivo: "video/isaac3.mp4",    titulo: "posada" },
  { tipo: "video", archivo: "video/isaac7.mp4",    titulo: "posada" },
  { tipo: "video", archivo: "video/lentes2.mp4",   titulo: "lentes" },
  { tipo: "video", archivo: "video/navidad1.mp4",  titulo: "Para recordar" }
];

// ====== Título que cambia de color letra por letra ======
const colores = ["#ff5252", "#ffb142", "#fffa65", "#32ff7e", "#18dcff", "#7d9bff", "#ff79d1"];
const titulo = document.getElementById("titulo");
const texto = titulo.textContent;
titulo.setAttribute("aria-label", texto);
titulo.textContent = "";

const letras = [];
texto.split(" ").forEach((palabra, i) => {
  if (i > 0) titulo.append(" ");
  const grupo = document.createElement("span");
  grupo.className = "palabra";
  grupo.setAttribute("aria-hidden", "true");
  [...palabra].forEach(caracter => {
    const span = document.createElement("span");
    span.className = "letra";
    span.textContent = caracter;
    span.style.color = colores[letras.length % colores.length];
    letras.push(span);
    grupo.append(span);
  });
  titulo.append(grupo);
});

// Cada instante cambia una sola letra, en orden
let actual = 0;
let vuelta = 1;
setInterval(() => {
  letras[actual].style.color = colores[(actual + vuelta) % colores.length];
  actual = (actual + 1) % letras.length;
  if (actual === 0) vuelta++;
}, 150);

// ====== Galería ======
const galeria = document.getElementById("galeria");
const visor = document.getElementById("visor");
const visorImg = document.getElementById("visorImg");
const visorTitulo = document.getElementById("visorTitulo");

elementos.forEach(el => {
  const figura = document.createElement("figure");
  figura.dataset.tipo = el.tipo;

  let medio;
  if (el.tipo === "foto") {
    medio = document.createElement("img");
    medio.alt = el.titulo;
    medio.loading = "lazy";
    medio.addEventListener("click", () => {
      visorImg.src = el.archivo;
      visorImg.alt = el.titulo;
      visorTitulo.textContent = el.titulo;
      visor.showModal();
    });
  } else {
    medio = document.createElement("video");
    medio.controls = true;
    medio.preload = "metadata";
    medio.playsInline = true;
    // Al reproducir un video se pausan los demás
    medio.addEventListener("play", () => {
      document.querySelectorAll("video").forEach(v => { if (v !== medio) v.pause(); });
    });
  }
  medio.src = el.archivo;

  const pie = document.createElement("figcaption");
  pie.textContent = el.titulo;

  figura.append(medio, pie);
  galeria.append(figura);
});

// ====== Filtros ======
document.querySelectorAll(".filtro").forEach(boton => {
  boton.addEventListener("click", () => {
    document.querySelector(".filtro.activo").classList.remove("activo");
    boton.classList.add("activo");
    const filtro = boton.dataset.filtro;
    document.querySelectorAll("figure").forEach(f => {
      f.hidden = filtro !== "todo" && f.dataset.tipo !== filtro;
      if (f.hidden) f.querySelector("video")?.pause();
    });
  });
});

// ====== Cerrar la foto grande ======
document.getElementById("cerrar").addEventListener("click", () => visor.close());
visor.addEventListener("click", e => { if (e.target === visor) visor.close(); });

