function calcularPrecio(precioUnitario, cantidad) {
    const precioTotal = precioUnitario * cantidad;
    return precioTotal;
} 

//una funcion que decide
//const botonReservas = document.querySelector("#boton-reservar");
//    botonReservas.addEventListener("click", function() {
//    console.log("El usuario hizo click en el botón de reservar");
//    });

function puedeReservar (cantidad) {
    return cantidad > 0; 
}
const botonReservar = document.querySelector("#boton-reservar");
const tazasDisponibles = document.querySelector("#tazas-disponibles");  

botonReservar.addEventListener("click", function() {
    const tazasActualas = Number(tazasDisponibles.textContent);

    if (puedeReservar(tazasActualas)) {
        tazasDisponibles.textContent = tazasActualas - 1;
        console.log("Reserva registrada");
    } else {
      botonReservar.textContent = "Sin cupos";  
      botonReservar.disabled = true;
      console.log("No hay cupos disponibles");
    }
});