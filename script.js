// =====================================================
// EVALUACIÓN 2 - Clonar el blog con JavaScript Vanilla
// =====================================================
//
// OBJETIVO:
// Recrear, usando SOLO JavaScript, la misma estructura
// que aparece en "blog-original.html".
//
// REGLAS:
// - No puedes escribir HTML directamente en index.html.
// - Debes usar métodos del DOM: createElement, appendChild,
//   textContent, setAttribute, classList, etc.
// - Puedes apoyarte en innerHTML solo si el profesor lo permite.
//
// PISTAS DE COMANDOS QUE NECESITARÁS:
//   document.getElementById("app")
//   document.createElement("tag")
//   elemento.textContent = "..."
//   elemento.classList.add("clase")
//   elemento.setAttribute("href", "#")
//   padre.appendChild(hijo)
//   elemento.addEventListener("click", funcion)
// =====================================================


// 1) Obtener el contenedor principal donde se montará el blog
const app = document.getElementById("app");
// console.log(app);


// =====================================================
// 2) CREAR EL HEADER DEL BLOG
// =====================================================
function crearHeader() {
    const header = document.createElement("header");
    header.classList.add("blog-header");

    const titulo = document.createElement("h1");
    titulo.textContent = "Mi Blog de Tecnología";
    header.appendChild(titulo);

    const lema = document.createElement("p");
    lema.classList.add("lema");
    lema.textContent = "Aprendiendo JavaScript paso a paso";
    header.appendChild(lema);

    const nav = document.createElement("nav");
    const listaNav = document.createElement("ul");
    const items = ["Inicio", "Artículos", "Sobre mí", "Contacto"];

    items.forEach((item) => {
        const li = document.createElement("li");
        const enlace = document.createElement("a");
        enlace.setAttribute("href", "#");
        enlace.textContent = item;
        li.appendChild(enlace);
        listaNav.appendChild(li);
    });

    nav.appendChild(listaNav);
    header.appendChild(nav);

    app.appendChild(header);
}
console.log("Header creado ✔");

// =====================================================
// 3) CREAR LA SECCIÓN DE ARTÍCULOS
// =====================================================
const posts = [
    {
        titulo: "Introducción a JavaScript",
        fecha: "01/05/2026",
        autor: "Profesor",
        contenido: "JavaScript es el lenguaje más usado en la web. Permite agregar interactividad a las páginas y modificar el HTML en tiempo real."
    },
    {
        titulo: "Manipulación del DOM",
        fecha: "03/05/2026",
        autor: "Profesor",
        contenido: "El DOM (Document Object Model) es la representación del HTML que JavaScript puede modificar usando métodos como getElementById o querySelector."
    },
    {
        titulo: "Eventos en JavaScript",
        fecha: "05/05/2026",
        autor: "Profesor",
        contenido: "Los eventos permiten responder a acciones del usuario, como clics, teclas o envíos de formularios. Se usan con addEventListener."
    }
];

function crearArticulos() {
    const main = document.createElement("main");
    main.classList.add("contenido");

    const seccionArticulos = document.createElement("section");
    seccionArticulos.classList.add("articulos");

    posts.forEach((post) => {
        const article = document.createElement("article");
        article.classList.add("post");

        const h2 = document.createElement("h2");
        h2.textContent = post.titulo;
        article.appendChild(h2);

        const meta = document.createElement("p");
        meta.classList.add("meta");
        meta.textContent = `Publicado el ${post.fecha} por ${post.autor}`;
        article.appendChild(meta);

        const contenido = document.createElement("p");
        contenido.textContent = post.contenido;
        article.appendChild(contenido);

        const boton = document.createElement("button");
        boton.classList.add("btn-leer");
        boton.textContent = "Leer más";
        boton.addEventListener("click", () => {
            alert(post.titulo);
        });
        article.appendChild(boton);

        seccionArticulos.appendChild(article);
    });

    main.appendChild(seccionArticulos);
    main.appendChild(crearSidebar());
    app.appendChild(main);
}
console.log("Sección de artículos creado ✔");

// =====================================================
// 4) CREAR EL SIDEBAR (ASIDE) DE CATEGORÍAS
// =====================================================
function crearSidebar() {
    const aside = document.createElement("aside");
    aside.classList.add("sidebar");

    const titulo = document.createElement("h3");
    titulo.textContent = "Categorías";
    aside.appendChild(titulo);

    const listaCategorias = document.createElement("ul");
    const categorias = ["HTML", "CSS", "JavaScript", "Frameworks"];

    categorias.forEach((categoria) => {
        const li = document.createElement("li");
        li.textContent = categoria;
        listaCategorias.appendChild(li);
    });

    aside.appendChild(listaCategorias);
    return aside;
}
console.log("Sidebar creado ✔");

// =====================================================
// 5) CREAR EL FOOTER
// =====================================================
function crearFooter() {
    const footer = document.createElement("footer");
    footer.classList.add("blog-footer");

    const parrafo = document.createElement("p");
    parrafo.textContent = "© 2026 Mi Blog - Evaluación 2";
    footer.appendChild(parrafo);

    app.appendChild(footer);
}
console.log("Footer creado ✔");

// =====================================================
// 6) EJECUTAR TODAS LAS FUNCIONES EN ORDEN
// =====================================================
crearHeader();
crearArticulos();
crearFooter();

console.log("Blog generado con JavaScript ✔");
