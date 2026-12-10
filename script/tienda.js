//obtener productos de la api

let productosGlobales = [];

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        productosGlobales = data;
        dibujarProductos(productosGlobales);
    })

console.log(productosGlobales);


// Generar el html de los productos y mostrarlos en cards con JS

function crearCardProducto(producto) {
    const titulo = producto.title.substring(0, 20) + "...";
    //return `titulo: ${titulo}`;
    return `
        <div class="producto">
            <img src="${producto.image}" alt="${producto.title}">
            <div class="producto-descripcion">
                <span>${producto.category}</span>
                <h5>${titulo}</h5>
                <h4>$${producto.price.toFixed(2)}</h4>
            </div>
            <a id="btn-ver-${producto.id}" class="ver-descripcion">
                Ver descripción
            </a>
            <a id="btn-agregar-${producto.id}" class="carrito">
                <i class="fal fa-shopping-cart"></i> Agregar
            </a>
        </div>
    `;
}

//DOM

function dibujarProductos(productos) {
    const contenedor= document.querySelector(".productos-container");
    contenedor.innerHTML = productos.map(producto => crearCardProducto(producto)).join("");
    adjuntarEventos();
}


// Crear evento click en los botones "Agregar"

function adjuntarEventos(){
    productosGlobales.forEach(producto => {

        const boton = document.getElementById(`btn-agregar-${producto.id}`);
        if(boton){
            boton.addEventListener("click", () => {
                agregarAlCarrito(producto);
            });
        }

        const botonVer = document.getElementById(`btn-ver-${producto.id}`);
        if(botonVer){
            botonVer.addEventListener("click", () => {
                abrirModal(producto);
            });
        }


    });
}

//agregar al carrtio

function agregarAlCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.push({
        id: producto.id,
        title: producto.title,
        price: producto.price,
        image: producto.image,
        cantidad: 1
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

//abrir modal

// function abrirModal(producto) {
//     const modal = document.createElement("div");
//     modal.classList.add("modal");
//     modal.innerHTML = `
//         <div class="modal-content">
//             <span class="close">&times;</span>
//             <h2>${producto.title}</h2>
//             <img src="${producto.image}" alt="${producto.title}">
//             <p>${producto.description}</p>
//             <h4>$${producto.price.toFixed(2)}</h4>
//         </div>
//     `;
//     document.body.appendChild(modal);

//     const span = modal.querySelector(".close");
//     span.onclick = function() {
//         modal.remove();
//     }

//     window.onclick = function(event) {
//         if (event.target == modal) {
//             modal.remove();
//         }
//     }
// }