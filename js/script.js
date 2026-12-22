// Lógica sencilla para contar las inscripciones seleccionadas.
let cantidad = 0;
let total = 0;
const cantidadTexto = document.getElementById("cantidad");
const totalTexto = document.getElementById("total");

document.querySelectorAll(".btn-inscribir").forEach(function(boton) {
  boton.addEventListener("click", function() {
    if (boton.classList.contains("inscrito")) return;
    const curso = boton.dataset.curso;
    const precio = Number(boton.dataset.precio);
    cantidad = cantidad + 1;
    total = total + precio;
    cantidadTexto.textContent = cantidad;
    totalTexto.textContent = "Bs. " + total;
    alert("Te inscribiste en: " + curso + "\nPrecio: Bs. " + precio +
      "\nCantidad de cursos: " + cantidad + "\nTotal acumulado: Bs. " + total);
    boton.textContent = "Inscrito";
    boton.classList.add("inscrito");
    boton.disabled = true;
  });
});