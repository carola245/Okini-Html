const metodos = ["V60", "Kyoto", "Siphon", "Prensa francesa"];

for (const metodo of metodos) {
    console.log(metodo);
}

const reserva = [2,1,2,1,2]
let total = 0;

for (const cantidad of reserva) {

    total += cantidad;
}

console.log(total);

function puedeReservar(cantidad) {
    if (cantidad <= 2) {
        return true;
    } else {
        return false;
    }
}