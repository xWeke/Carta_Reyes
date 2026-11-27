(() => {
  "use strict";

  const CARTAS = (window.CONFIG && window.CONFIG.cartas) || [];
  const $ = (s, raiz = document) => raiz.querySelector(s);

  const escenaSobre = $("#escena-sobre");
  const escenaCarta = $("#escena-carta");
  const contSobres = $("#sobres");
  const carta = $("#carta");
  const volver = $("#volver");

  // Animaciones lanzadas por JS (para poder deshacerlas al volver)
  let anims = [];
  const animar = (el, frames, opts) => {
    const a = el.animate(frames, { fill: "forwards", ...opts });
    anims.push(a);
    return a;
  };
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

  // ---------------- Sobres ----------------
  const sobres = CARTAS.map((c, i) => {
    const item = $("#tpl-sobre").content.firstElementChild.cloneNode(true);
    item.classList.add("lacre-" + (c.lacre || "rojo"));
    item.style.setProperty("--retardo-llegada", i * 0.25 + "s");
    $(".para", item).textContent = "Carta de " + c.de;
    $(".sello", item).setAttribute("aria-label", "Abrir la carta de " + c.de);
    $(".sobre", item).addEventListener("click", () => abrir(c, item));
    contSobres.append(item);
    return item;
  });

  // ---------------- Contenido de la carta ----------------
  // Texto con **negrita** → nodos de texto y <strong> (nunca innerHTML)
  function conEnfasis(el, texto) {
    String(texto)
      .split(/\*\*(.+?)\*\*/)
      .forEach((trozo, i) => {
        if (!trozo) return;
        if (i % 2) {
          const b = document.createElement("strong");
          b.textContent = trozo;
          el.append(b);
        } else {
          el.append(trozo);
        }
      });
    return el;
  }

  function crearTarjeta(r, iconoVacio = "🎁") {
    const li = document.createElement("li");
    const tarjeta = document.createElement(r.enlace ? "a" : "div");
    tarjeta.className = "regalo";
    if (r.enlace) {
      tarjeta.href = r.enlace;
      tarjeta.target = "_blank";
      tarjeta.rel = "noopener noreferrer";
    }

    const foto = document.createElement("div");
    foto.className = "regalo-foto";
    const ponerVacia = () => {
      foto.classList.add("vacia");
      foto.replaceChildren(iconoVacio);
    };
    if (r.foto) {
      const img = document.createElement("img");
      img.src = r.foto;
      img.alt = r.nombre || "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer"; // algunas tiendas bloquean imágenes enlazadas desde otra web
      img.addEventListener("error", ponerVacia, { once: true });
      foto.append(img);
    } else {
      ponerVacia();
    }

    const nombre = document.createElement("p");
    nombre.className = "regalo-nombre";
    nombre.textContent = r.nombre || "";
    tarjeta.append(foto, nombre);

    if (r.nota) {
      const nota = document.createElement("p");
      nota.className = "regalo-nota";
      nota.textContent = r.nota;
      tarjeta.append(nota);
    }
    if (r.enlace) {
      const ver = document.createElement("span");
      ver.className = "regalo-ver";
      ver.textContent = "ver regalo ↗";
      tarjeta.append(ver);
    }
    li.append(tarjeta);
    return li;
  }

  // Grupo plegable (p. ej. "Relojes"): una fila con miniaturas que despliega sus tarjetas
  function crearGrupo(g) {
    const li = document.createElement("li");
    li.className = "grupo";
    const det = document.createElement("details");
    det.className = "grupo-desplegable";

    const sum = document.createElement("summary");
    const minis = document.createElement("span");
    minis.className = "grupo-miniaturas";
    const conFoto = (g.regalos || []).filter((r) => r.foto).slice(0, 3);
    if (conFoto.length) {
      conFoto.forEach((r) => {
        const img = document.createElement("img");
        img.src = r.foto;
        img.alt = "";
        img.addEventListener("error", () => img.remove(), { once: true });
        minis.append(img);
      });
    } else {
      minis.classList.add("solo-icono");
      minis.textContent = g.icono || "🎁";
    }
    const textos = document.createElement("span");
    textos.className = "grupo-textos";
    const nombre = document.createElement("span");
    nombre.className = "grupo-nombre";
    nombre.textContent = g.grupo;
    const n = (g.regalos || []).length;
    const cuenta = document.createElement("span");
    cuenta.className = "grupo-cuenta";
    cuenta.textContent = n === 1 ? "1 opción" : n + " opciones";
    textos.append(nombre, cuenta);
    const flecha = document.createElement("span");
    flecha.className = "grupo-flecha";
    flecha.setAttribute("aria-hidden", "true");
    sum.append(minis, textos, flecha);

    const lista = document.createElement("ul");
    lista.className = "regalos grupo-contenido";
    lista.append(...(g.regalos || []).map((r) => crearTarjeta(r, g.icono || "🎁")));

    det.append(sum, lista);
    det.addEventListener("toggle", () => {
      if (!det.open) return;
      lista.querySelectorAll(":scope > li").forEach((it, i) =>
        it.animate(
          [{ transform: "translateY(-8px)", opacity: 0 }, { transform: "none", opacity: 1 }],
          { duration: 380, delay: i * 70, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
        )
      );
    });
    li.append(det);
    return li;
  }

  function crearDeseo(r, i) {
    const li = document.createElement("li");
    if (r.destacado) li.className = "destacado";
    const num = document.createElement("span");
    num.className = "deseo-num";
    num.textContent = i + 1 + ".";
    const texto = document.createElement("span");
    texto.className = "deseo-texto";
    const nombre = document.createElement("span");
    nombre.className = "deseo-nombre";
    nombre.textContent = r.nombre || "";
    texto.append(nombre);
    if (r.nota) {
      const nota = document.createElement("span");
      nota.className = "deseo-nota";
      nota.textContent = r.nota;
      texto.append(" ", nota);
    }
    li.append(num, texto);
    return li;
  }

  function rellenarCarta(c) {
    $("#antetitulo").textContent = "Carta de " + c.de;
    $("#saludo").textContent = c.saludo || "";
    $("#cuerpo").replaceChildren(
      ...String(c.texto || "")
        .split("\n")
        .filter((t) => t.trim())
        .map((t) => conEnfasis(document.createElement("p"), t.trim()))
    );

    const regalos = c.regalos || [];
    let lista;
    if (c.formato === "lista") {
      lista = document.createElement("ol");
      lista.className = "deseos";
      lista.append(...regalos.map(crearDeseo));
    } else {
      lista = document.createElement("ul");
      lista.className = "regalos";
      lista.append(...regalos.map((r) => (r.grupo ? crearGrupo(r) : crearTarjeta(r))));
    }
    $("#lista").replaceChildren(lista);
    $(".titulo-lista").hidden = regalos.length === 0;

    $("#despedida").textContent = c.despedida || "";
    $("#firma").textContent = c.de;
    $("#posdata").textContent = c.posdata || "";
    carta.dataset.carta = c.id;
  }

  // ---------------- Cielo ----------------
  function sembrarEstrellas() {
    const cont = $("#estrellas");
    const n = window.innerWidth < 600 ? 90 : 160;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "estrella";
      const tam = Math.random() < 0.85 ? 1 + Math.random() * 1.2 : 2 + Math.random() * 1.2;
      s.style.cssText =
        `left:${Math.random() * 100}%;top:${Math.pow(Math.random(), 1.4) * 85}%;` +
        `width:${tam}px;height:${tam}px;` +
        `--dur:${2 + Math.random() * 4}s;--retardo:${-Math.random() * 6}s;` +
        `--op-min:${0.1 + Math.random() * 0.3};--op-max:${0.6 + Math.random() * 0.4}`;
      frag.append(s);
    }
    cont.append(frag);
  }

  function estrellaFugaz() {
    if (!document.hidden) {
      const f = document.createElement("span");
      f.className = "fugaz";
      f.style.left = 10 + Math.random() * 80 + "vw";
      f.style.top = 5 + Math.random() * 35 + "vh";
      $("#estrellas").append(f);
      const ang = 150 + Math.random() * 20; // hacia abajo a la izquierda
      f.animate(
        [
          { transform: `rotate(${ang}deg) translateX(0) scaleX(.2)`, opacity: 0 },
          { transform: `rotate(${ang}deg) translateX(-80px) scaleX(1)`, opacity: 1, offset: 0.3 },
          { transform: `rotate(${ang}deg) translateX(-320px) scaleX(.4)`, opacity: 0 },
        ],
        { duration: 1100, easing: "ease-out" }
      ).finished.then(() => f.remove());
    }
    setTimeout(estrellaFugaz, 5000 + Math.random() * 7000);
  }

  // ---------------- Apertura ----------------
  let abierto = false;

  async function abrir(c, item) {
    if (abierto) return;
    abierto = true;
    escenaSobre.classList.add("abriendo");
    item.classList.add("elegido");
    sobres.forEach((s) => ($(".sello", s).disabled = true));
    rellenarCarta(c);

    const sobre = $(".sobre", item);
    const sello = $(".sello", item);
    const solapa = $(".solapa", item);
    const mini = $(".carta-mini", item);
    const otros = sobres.filter((s) => s !== item);

    // 0. Los otros sobres se retiran y el elegido se centra (FLIP)
    if (otros.length) {
      await Promise.all(
        otros.map((o) =>
          animar(o, [
            { transform: "none", opacity: 1 },
            { transform: "translateY(30px) scale(.92)", opacity: 0 },
          ], { duration: 400, easing: "ease-in" }).finished
        )
      );
      const antes = item.getBoundingClientRect();
      otros.forEach((o) => (o.hidden = true));
      const despues = item.getBoundingClientRect();
      const dx = antes.left - despues.left;
      const dy = antes.top - despues.top;
      const k = antes.width / despues.width;
      await animar(item, [
        { transform: `translate(${dx + (antes.width - despues.width) / 2}px, ${dy + (antes.height - despues.height) / 2}px) scale(${k})` },
        { transform: "none" },
      ], { duration: 650, easing: "cubic-bezier(.3,.7,.2,1)" }).finished;
    }

    // 1. El sello se agrieta y se parte en dos
    await animar(sello, [
      { transform: "translate(-50%,-50%) scale(1)" },
      { transform: "translate(-50%,-50%) scale(1.12) rotate(-4deg)", offset: 0.5 },
      { transform: "translate(-50%,-50%) scale(1.08) rotate(3deg)" },
    ], { duration: 260, easing: "ease-in-out" }).finished;

    const [izq, der] = sello.querySelectorAll(".mitad");
    const caer = { duration: 750, easing: "cubic-bezier(.45,0,.8,.55)" };
    animar(izq, [
      { transform: "none", opacity: 1 },
      { transform: "translate(-26px, 10px) rotate(-18deg)", opacity: 1, offset: 0.3 },
      { transform: "translate(-60px, 160px) rotate(-70deg)", opacity: 0 },
    ], caer);
    animar(der, [
      { transform: "none", opacity: 1 },
      { transform: "translate(24px, 8px) rotate(16deg)", opacity: 1, offset: 0.3 },
      { transform: "translate(64px, 170px) rotate(65deg)", opacity: 0 },
    ], caer);
    await esperar(260);

    // 2. La solapa se abre en 3D; a mitad de giro pasa por detrás de la carta
    await animar(solapa, [
      { transform: "rotateX(0deg)" },
      { transform: "rotateX(90deg)" },
    ], { duration: 380, easing: "cubic-bezier(.5,0,1,1)" }).finished;
    solapa.classList.add("detras");
    await animar(solapa, [
      { transform: "rotateX(90deg)" },
      { transform: "rotateX(180deg)" },
    ], { duration: 460, easing: "cubic-bezier(0,0,.3,1)" }).finished;

    // 3. La carta asoma del sobre
    await animar(mini, [
      { transform: "translateY(0)" },
      { transform: "translateY(-64%)" },
    ], { duration: 1000, easing: "cubic-bezier(.3,.7,.3,1)" }).finished;
    await esperar(200);

    // 4. El sobre se retira y la carta se despliega
    animar(sobre, [
      { transform: "none", opacity: 1 },
      { transform: "translateY(45vh) scale(.85)", opacity: 0 },
    ], { duration: 900, easing: "cubic-bezier(.5,0,.9,.6)" });
    await esperar(250);
    mostrarCarta(true);
    await esperar(700);
    escenaSobre.hidden = true;
  }

  function mostrarCarta(conAnimacion) {
    escenaCarta.hidden = false;
    escenaCarta.scrollTop = 0;
    volver.hidden = false;

    const entrada = conAnimacion ? 1000 : 600;
    animar(carta, [
      { transform: "translateY(80px) scale(.9)", opacity: 0 },
      { transform: "none", opacity: 1 },
    ], { duration: entrada, easing: "cubic-bezier(.2,.8,.2,1)" });

    const items = carta.querySelectorAll("#lista > ul > li, #lista > ol > li");
    const paso = Math.min(130, 1400 / Math.max(items.length, 1));
    items.forEach((li, i) => {
      animar(li, [
        { transform: "translateY(20px)", opacity: 0 },
        { transform: "none", opacity: 1 },
      ], { duration: 600, delay: entrada * 0.6 + i * paso, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
    });
    animar(volver, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: entrada, fill: "both" });
  }

  function cerrar() {
    anims.forEach((a) => a.cancel());
    anims = [];
    escenaCarta.hidden = true;
    volver.hidden = true;
    escenaSobre.hidden = false;
    escenaSobre.classList.remove("abriendo");
    sobres.forEach((s) => {
      s.hidden = false;
      s.classList.remove("elegido");
      $(".solapa", s).classList.remove("detras");
      $(".sello", s).disabled = false;
      // reinicia la llegada del sobre
      const flota = $(".sobre-flota", s);
      flota.style.animation = "none";
      void flota.offsetWidth;
      flota.style.animation = "";
    });
    abierto = false;
  }

  // ---------------- Arranque ----------------
  sembrarEstrellas();
  setTimeout(estrellaFugaz, 2500);
  volver.addEventListener("click", cerrar);

  // ?carta=andrea → salta directamente a esa carta (para probar)
  const directa = CARTAS.find((c) => c.id === new URLSearchParams(location.search).get("carta"));
  if (directa) {
    abierto = true;
    rellenarCarta(directa);
    escenaSobre.hidden = true;
    mostrarCarta(false);
  }
})();
