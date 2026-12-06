function calcularPrecio (precioUnitario, cantidad) {
    const precioTotal = precioUnitario * cantidad;
    return precioTotal;
} 
console.log(calcularPrecio(5, 3));
console.log(calcularPrecio(3, 4));
console.log(calcularPrecio(7,1));

//una funcion que decide
function puedeReservar (cantidad) {
    if (cantidad <= 2) {
        return true;
    } else {
        return false;
    }
}
if (puedeReservar(3)) {
    console.log("Se puede reservar");
} else {
    console.log("Lo siento, máximo 2 tazas por persona");
}

//una funcion parecida, generada por IA
function puedeReservar (cantidad) {
    return cantidad <= 2;
}
if (puedeReservar(3)) {
    console.log("Se puede reservar");
} else {
    console.log("Lo siento, máximo 2 tazas por persona");
}

//una funcion que decide si se puede reservar, con 2 parametros; reserva max por persona y por dia
function tazasMaximasporDia (reservasDelDia, tazasMaximasporPersona) {
    if (reservasDelDia <=50 && tazasMaximasporPersona <= 2) {
        return true;
    } else {
        return false;
    }
}
    if (tazasMaximasporDia(50, 2)) {
        console.log("Reserva confirmada");
} else { 
    console.log("Cupo lleno, vuelve mañana");
} 
