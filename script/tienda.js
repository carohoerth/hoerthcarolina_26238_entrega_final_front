//obtener productos de la api: conexion de tienda.js con mock api

let productosGlobales = [];

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        productosGlobales = data;
        dibujarProductos(productosGlobales);
    })

console.log(productosGlobales);


// Generar el html de los productos y mostrarlos en cards con JS: creación de cards html con js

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

//DOM: renderizado con mao

function dibujarProductos(productos) {
    const contenedor= document.querySelector(".productos-container");
    contenedor.innerHTML = productos.map(producto => crearCardProducto(producto)).join("");
    adjuntarEventos();
}


// Crear evento click en los botones "Agregar al carrito" y "Ver descripción" de cada producto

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

//función agregar al carrito

function agregarAlCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const indiceExistente = carrito.findIndex(item => item.id === producto.id);

    if(indiceExistente !== -1) {
        carrito[indiceExistente].cantidad++;
    }
    else {
         carrito.push({
        id: producto.id,
        title: producto.title,
        price: producto.price,
        image: producto.image,
        cantidad: 1
    });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

//abrir modal

function abrirModal(producto) {
    document.getElementById("modalImagen").src = producto.image;
    document.getElementById('modalImagen').alt = producto.title;
    document.getElementById('modalTitulo').textContent = producto.title;
    document.getElementById('modalDescripcion').textContent = producto.description;
    document.getElementById('modalPrecio').textContent = `$${producto.price.toFixed(2)}`;
    document.getElementById('overlayModal').classList.add('visible');
}

function cerrarModal() {
    document.getElementById('overlayModal').classList.remove('visible');
}


document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnCerrarModal').addEventListener('click', cerrarModal);
    document.getElementById('overlayModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('overlayModal')) {
            cerrarModal();
        }
    });

})
