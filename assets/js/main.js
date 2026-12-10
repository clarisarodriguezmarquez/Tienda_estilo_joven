
let cantidad = 0;

const contador = document.getElementById("cantidad");
const botonesComprar = document.querySelectorAll(".producto button");

botonesComprar.forEach(boton => {
    boton.addEventListener("click", function() {
        cantidad++;
        contador.textContent = cantidad;

        alert("¡Producto agregado al carrito!");
    });
});




const buscador = document.getElementById("buscador");
const productos = document.querySelectorAll(".producto");
const sinResultados = document.getElementById("sin-resultados");




const botonesCategoria = document.querySelectorAll(".categoria");

let categoriaSeleccionada = "todos";

function filtrarProductos() {

    let texto = buscador.value.toLowerCase().trim();
    let encontrados = 0;

    productos.forEach(producto => {

        let nombre = producto.querySelector("h3").textContent.toLowerCase();
        let categoria = producto.dataset.categoria;

        let coincideNombre = nombre.includes(texto);

        let coincideCategoria =
            categoriaSeleccionada === "todos" ||
            categoria === categoriaSeleccionada;

        if (coincideNombre && coincideCategoria) {
            producto.style.display = "block";
            encontrados++;
        } else {
            producto.style.display = "none";
        }

    });

    sinResultados.hidden = encontrados > 0;
}




buscador.addEventListener("input", filtrarProductos);




botonesCategoria.forEach(boton => {

    boton.addEventListener("click", function() {

        categoriaSeleccionada = boton.dataset.categoria;

        filtrarProductos();

    });

});




const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();

    let respuesta = document.getElementById("respuesta-formulario");

    if (nombre === "" || correo === "" || mensaje === "") {

        respuesta.textContent = "Completa todos los campos.";
        respuesta.style.color = "red";

        return;
    }

    let expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionCorreo.test(correo)) {

        respuesta.textContent = "Escribe un correo válido.";
        respuesta.style.color = "red";

        return;
    }

    respuesta.textContent =
        "¡Gracias " + nombre + "! Tu mensaje fue validado correctamente.";

    respuesta.style.color = "green";

    formulario.reset();

});