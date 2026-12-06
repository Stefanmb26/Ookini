console.log("V60");
console.log("Kyoto");
console.log("Siphon");
console.log("Prensa Francesa");
//lista de metodos, se llama Arrays
const metodos = ["V60", "Kyoto", "Siphon", "Prensa Francesa"];

//Instruccion que recorre la lista y que hace algo con cada elemento de la lista    
for (const metodo of metodos) {
    console.log(metodo);
}
console.log("Fin de la lista de metodos");

//ejemplo de un bucle de reservas de 1 dia
const reservasDelDia = [1, 2, 1, 2, 2];  
let totalTazas = 0;

for (const cantidad of reservasDelDia) {
    totalTazas = totalTazas + cantidad;
}
console.log("Total de tazas reservadas:", totalTazas);

