// ==========================================
// F01 · CONTENIDO DINÁMICO
// ==========================================
const catalogoTaurino = [
    {
        id: 1,
        nombre: "Miura",
        categoria: "Ganadería",
        encaste: "Miura (Cabrera / Gallardo)",
        ubicacion: "Lora del Río, Sevilla",
        imagen: "../img/toromiura.jfif",
        descripcion: "Fundada en 1842. Ejemplares de gran presencia, alzada, sentido y memoria."
    },
    {
        id: 2,
        nombre: "Victorino Martín",
        categoria: "Ganadería",
        encaste: "Albaserrada",
        ubicacion: "Portezuelo, Cáceres",
        imagen: "../img/torovictorino.jpg",
        descripcion: "Toro cárdeno, compacto, de finas líneas y gran capacidad para humillar."
    },
    {
        id: 3,
        nombre: "Juan Pedro Domecq",
        categoria: "Ganadería",
        encaste: "Domecq",
        ubicacion: "El Castillo de las Guardas, Sevilla",
        imagen: "../img/torodomecq.jfif",
        descripcion: "Referente por su clase, nobleza y plasticidad en la embestida."
    },
    {
        id: 4,
        nombre: "Fuente Ymbro",
        categoria: "Ganadería",
        encaste: "Domecq (Jandilla)",
        ubicacion: "San José del Valle, Cádiz",
        imagen: "../img/torofuente.jfif",
        descripcion: "Sello de casta, movilidad vibrante y transmisión en el ruedo."
    },
    {
        id: 5,
        nombre: "Plaza de Las Ventas",
        categoria: "Plaza",
        estiloPlaza: "Monumental · Neomudéjar",
        ubicacion: "Madrid, España",
        imagen: "../img/plaza1.jfif",
        descripcion: "Una de las plazas de toros más emblemáticas del mundo taurino."
    },
    {
        id: 6,
        nombre: "Real Maestranza",
        categoria: "Plaza",
        estiloPlaza: "Histórica · Barroca",
        ubicacion: "Sevilla, España",
        imagen: "../img/plaza2.jpg",
        descripcion: "Catedral del toreo sevillano con su albero característico y la Puerta del Príncipe."
    },
    {
        id: 7,
        nombre: "Plaza de Acho",
        categoria: "Plaza",
        estiloPlaza: "Histórica · Decana de América",
        ubicacion: "Lima, Perú",
        imagen: "../img/plaza6.jpg",
        descripcion: "Referente histórico del toreo en América y escenario de grandes tardes."
    }
];

const contenedorCatalogo = document.getElementById("catalogo-dinamico");
const inputBuscador = document.getElementById("buscador-catalogo");
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const mensajeVacio = document.getElementById("mensaje-vacio");

const CLAVE_COLECCION = "coleccionTaurina";
const contadorColeccion = document.getElementById("contador-coleccion");
const listaColeccion = document.getElementById("lista-coleccion");
const btnLimpiarColeccion = document.getElementById("btn-limpiar-coleccion");

let categoriaActiva = "Todas";
let textoBusqueda = "";
let coleccionIds = cargarColeccion();

// ==========================================
// F03 · COLECCIÓN INTERACTIVA (localStorage)
// ==========================================
function cargarColeccion() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_COLECCION));
        return Array.isArray(datos) ? datos : [];
    } catch {
        return [];
    }
}

function guardarColeccion() {
    localStorage.setItem(CLAVE_COLECCION, JSON.stringify(coleccionIds));
}

function alternarEnColeccion(id) {
    if (coleccionIds.includes(id)) {
        coleccionIds = coleccionIds.filter((itemId) => itemId !== id);
    } else {
        coleccionIds.push(id);
    }
    guardarColeccion();
    actualizarVistaColeccion();
    aplicarFiltros();
}

function actualizarVistaColeccion() {
    if (contadorColeccion) {
        contadorColeccion.textContent = coleccionIds.length;
    }

    if (!listaColeccion) return;
    listaColeccion.innerHTML = "";

    if (coleccionIds.length === 0) {
        const vacio = document.createElement("li");
        vacio.textContent = "Aún no has guardado elementos en tu cartel.";
        listaColeccion.appendChild(vacio);
        return;
    }

    coleccionIds.forEach((id) => {
        const elemento = catalogoTaurino.find((item) => item.id === id);
        if (!elemento) return;

        const li = document.createElement("li");
        li.textContent = `${elemento.nombre} (${elemento.categoria}) `;

        const btnQuitar = document.createElement("button");
        btnQuitar.type = "button";
        btnQuitar.textContent = "Quitar";
        btnQuitar.addEventListener("click", () => alternarEnColeccion(id));

        li.appendChild(btnQuitar);
        listaColeccion.appendChild(li);
    });
}

if (btnLimpiarColeccion) {
    btnLimpiarColeccion.addEventListener("click", () => {
        coleccionIds = [];
        guardarColeccion();
        actualizarVistaColeccion();
        aplicarFiltros();
    });
}

// ==========================================
// F01 · CREACIÓN Y RENDERIZADO DE TARJETAS
// ==========================================
function crearTarjetaElemento(item) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");

    const img = document.createElement("img");
    img.src = item.imagen;
    img.alt = item.nombre;

    const titulo = document.createElement("h3");
    titulo.textContent = item.nombre;

    const meta = document.createElement("p");
    const categoriaStrong = document.createElement("strong");
    categoriaStrong.textContent = item.categoria;
    meta.appendChild(categoriaStrong);
    meta.append(` · ${item.ubicacion}`);

    tarjeta.appendChild(img);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(meta);

    if (item.encaste) {
        const encaste = document.createElement("p");
        encaste.textContent = `Encaste: ${item.encaste}`;
        tarjeta.appendChild(encaste);
    } else if (item.estiloPlaza) {
        const estilo = document.createElement("p");
        estilo.textContent = `Tipo de plaza: ${item.estiloPlaza}`;
        tarjeta.appendChild(estilo);
    }

    const descripcion = document.createElement("p");
    descripcion.textContent = item.descripcion;
    tarjeta.appendChild(descripcion);

    const estaGuardado = coleccionIds.includes(item.id);
    const btnGuardar = document.createElement("button");
    btnGuardar.type = "button";
    btnGuardar.textContent = estaGuardado ? "Quitar de mi cartel" : "Guardar en mi cartel";
    btnGuardar.addEventListener("click", () => alternarEnColeccion(item.id));
    tarjeta.appendChild(btnGuardar);

    return tarjeta;
}

function renderizarCatalogo(lista) {
    if (!contenedorCatalogo) return;

    contenedorCatalogo.innerHTML = "";

    lista.forEach((item) => {
        const tarjeta = crearTarjetaElemento(item);
        contenedorCatalogo.appendChild(tarjeta);
    });
}

// ==========================================
// F02 · BÚSQUEDA Y FILTROS
// ==========================================
function obtenerListaFiltrada() {
    const termino = textoBusqueda.trim().toLowerCase();

    return catalogoTaurino.filter((item) => {
        const coincideCategoria =
            categoriaActiva === "Todas" || item.categoria === categoriaActiva;

        const datoEspecifico = item.encaste || item.estiloPlaza || "";
        const coincideTexto =
            termino === "" ||
            item.nombre.toLowerCase().includes(termino) ||
            item.ubicacion.toLowerCase().includes(termino) ||
            datoEspecifico.toLowerCase().includes(termino) ||
            item.descripcion.toLowerCase().includes(termino);

        return coincideCategoria && coincideTexto;
    });
}

function marcarBotonActivo() {
    botonesFiltro.forEach((boton) => {
        const esActivo = boton.dataset.categoria === categoriaActiva;
        boton.classList.toggle("activo", esActivo);
    });
}

function aplicarFiltros() {
    const filtrados = obtenerListaFiltrada();

    if (mensajeVacio) {
        mensajeVacio.hidden = filtrados.length > 0;
    }

    marcarBotonActivo();
    renderizarCatalogo(filtrados);
}

if (inputBuscador) {
    inputBuscador.addEventListener("input", (evento) => {
        textoBusqueda = evento.target.value;
        aplicarFiltros();
    });
}

botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
        categoriaActiva = boton.dataset.categoria;
        aplicarFiltros();
    });
});

// ==========================================
// ARRANQUE INICIAL
// ==========================================
actualizarVistaColeccion();
aplicarFiltros();
// ==========================================
// F04 · PERSONALIZACIÓN (MODO NOCTURNO)
// ==========================================
const CLAVE_TEMA = "temaTaurino";
const btnModoNocturno = document.getElementById("btn-modo-nocturno");

function aplicarTema(esNocturno) {
    document.body.classList.toggle("modo-nocturno", esNocturno);
    if (btnModoNocturno) {
        btnModoNocturno.textContent = esNocturno ? "Modo claro" : "Modo nocturno";
    }
}

const temaGuardado = localStorage.getItem(CLAVE_TEMA) === "oscuro";
aplicarTema(temaGuardado);

if (btnModoNocturno) {
    btnModoNocturno.addEventListener("click", () => {
        const activarOscuro = !document.body.classList.contains("modo-nocturno");
        localStorage.setItem(CLAVE_TEMA, activarOscuro ? "oscuro" : "claro");
        aplicarTema(activarOscuro);
    });
}