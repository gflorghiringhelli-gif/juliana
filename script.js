// ACTIVAR INVITACIÓN
function activarInvitacion() {
    const contenedorPrincipal = document.getElementById("contenedor-principal");
    const videoSobre = document.getElementById("videoSobre");
    const imgSobre = document.getElementById("imgSobreEstetica");
    const capaBoton = document.getElementById("capa-boton");
    const seccionFinal = document.getElementById("seccion-final");
    const videoPortada = document.getElementById("videoPortada");
    const musica = document.getElementById("musicaInvitacion");
    const musicBtn = document.getElementById("music-toggle");

    imgSobre.style.opacity = "0";
    capaBoton.style.display = "none";
    videoSobre.style.display = "block";
    if (videoSobre) {
        videoSobre.play().catch(() => {});
    }

    if (musica) {
        musica.load();
        musica.play().catch(err => console.log("Audio pendiente de interacción:", err));
    }
    if (musicBtn) {
        musicBtn.style.display = "flex";
    }

    setTimeout(() => {
        contenedorPrincipal.style.display = "none";
        seccionFinal.classList.remove("oculto");

        // Reproducir portada.mp4 UNA SOLA VEZ al entrar
        if (videoPortada) {
            videoPortada.currentTime = 0;
            videoPortada.loop = false;
            videoPortada.play().catch(() => {});
        }

        // Reproducir cada video de bloque UNA SOLA VEZ al bajar
        iniciarVideosDeBloquesAlScroll();

        renderCalendarioEnero2027();
        crearDestellosFondo();
        iniciarCuentaRegresiva();
        activarAnimacionesScroll();
    }, 2800);
}

// VIDEOS DE LOS BLOQUES: UNA SOLA VEZ AL ENTRAR EN PANTALLA
function iniciarVideosDeBloquesAlScroll() {
    const videos = document.querySelectorAll(".block-bg-video");
    videos.forEach(vid => {
        vid.loop = false;
        vid.dataset.played = "false";
        vid.pause();
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const vid = entry.target;
            if (vid.dataset.played === "true") return;

            vid.dataset.played = "true";
            vid.currentTime = 0;
            vid.play().catch(() => {});
            observer.unobserve(vid);
        });
    }, { threshold: 0.25 });

    videos.forEach(vid => observer.observe(vid));
}

// CALENDARIO DE ENERO 2027 MARCANDO EL DÍA 23
function renderCalendarioEnero2027() {
    const grid = document.getElementById("calendar-jan-2027");
    if (!grid || grid.children.length > 0) return;

    // 1 de enero de 2027 es viernes -> 4 espacios vacíos (Lun, Mar, Mié, Jue)
    const offset = 4;
    const totalDias = 31;

    for (let i = 0; i < offset; i++) {
        const empty = document.createElement("span");
        empty.className = "cal-day";
        grid.appendChild(empty);
    }

    for (let d = 1; d <= totalDias; d++) {
        const cell = document.createElement("span");
        cell.className = d === 23 ? "cal-day is-event" : "cal-day";
        cell.textContent = d;
        grid.appendChild(cell);
    }
}

// LUCES Y DESTELLOS DORADO/BRONCE DE FONDO
function crearDestellosFondo() {
    const container = document.getElementById("sparkles-container");
    if (!container || container.children.length > 0) return;

    const total = 48;
    for (let i = 0; i < total; i++) {
        const dot = document.createElement("span");
        dot.className = "sparkle";
        const size = (Math.random() * 4.6 + 2).toFixed(1);
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${(Math.random() * 100).toFixed(2)}%`;
        dot.style.top = `${(Math.random() * 100).toFixed(2)}%`;
        dot.style.setProperty("--dur", `${(Math.random() * 2.8 + 2.2).toFixed(2)}s`);
        dot.style.setProperty("--delay", `${(Math.random() * 3.5).toFixed(2)}s`);
        container.appendChild(dot);
    }
}

// CONTROL DE MÚSICA
function toggleMusic() {
    const musica = document.getElementById("musicaInvitacion");
    const icon = document.querySelector("#music-toggle i");
    if (!musica) return;

    if (musica.paused) {
        musica.play().then(() => {
            if (icon) {
                icon.classList.remove("fa-music-slash");
                icon.classList.add("fa-music");
            }
        }).catch(err => console.log("Error al reproducir:", err));
    } else {
        musica.pause();
        if (icon) {
            icon.classList.remove("fa-music");
            icon.classList.add("fa-music-slash");
        }
    }
}

// COPIAR ALIAS
function copiarAlias(texto) {
    navigator.clipboard.writeText(texto).then(() => {
        const toast = document.getElementById("toast");
        toast.innerText = "¡ALIAS COPIADO!";
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2500);
    });
}

// FAQ ACORDEÓN INTERACTIVO
function toggleFaq(boton) {
    const itemActual = boton.closest(".faq-item");
    const yaAbierto = itemActual.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach(item => item.classList.remove("open"));
    if (!yaAbierto) itemActual.classList.add("open");
}

// ANIMACIONES AL HACER SCROLL
function activarAnimacionesScroll() {
    const elementos = document.querySelectorAll(".anim-item, .anim-card");
    elementos.forEach((el, idx) => {
        el.style.transitionDelay = `${(idx % 4) * 75}ms`;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add("visible");
        });
    }, { threshold: 0.1 });

    elementos.forEach(el => {
        observer.observe(el);
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) el.classList.add("visible");
    });
}

// CUENTA REGRESIVA: 23/01/2027 20:30 HS
function iniciarCuentaRegresiva() {
    const fechaEvento = new Date("January 23, 2027 20:30:00").getTime();

    const intervalo = setInterval(() => {
        const ahora = new Date().getTime();
        const distancia = fechaEvento - ahora;

        if (distancia < 0) {
            clearInterval(intervalo);
            ["dias", "horas", "minutos", "segundos"].forEach(id => {
                document.getElementById(id).innerText = "00";
            });
            return;
        }

        const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

        document.getElementById("dias").innerText = dias.toString().padStart(2, "0");
        document.getElementById("horas").innerText = horas.toString().padStart(2, "0");
        document.getElementById("minutos").innerText = minutos.toString().padStart(2, "0");
        document.getElementById("segundos").innerText = segundos.toString().padStart(2, "0");
    }, 1000);
}