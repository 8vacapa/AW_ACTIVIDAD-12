document.getElementById('btnRetirar').addEventListener('click', retiroHistorial);

let tipoMovimiento = "";
let saldoActual = Number(localStorage.getItem("saldoActual")) || 0;
document.getElementById('saldo').innerText = (saldoActual);

mostrarHistorial();


function retiroHistorial() {
    const cantidad = Number(document.getElementById('numeroRetiro').value);

    if (saldoActual == 0) {
        alert("No hay dinero en tu cuenta :( ");
        return;
    } else if (isNaN(cantidad) || cantidad <= 0) {
        alert("Ingresa una cantidad válida pls");
        return;
    } else if (cantidad > saldoActual) {
        alert("Error: dinero insuficiente");
        return;
    }

    saldoActual = saldoActual - cantidad;
    document.getElementById('saldo').innerText = (saldoActual);
    localStorage.setItem("saldoActual", saldoActual);

    tipoMovimiento = "Retiro";
    const movimiento = { tipoMovimiento, saldoActual, cantidad };

    let historial = JSON.parse(localStorage.getItem("historial")) || [];
    historial.push(movimiento);
    localStorage.setItem("historial", JSON.stringify(historial));

    mostrarHistorial();
}



function depositar(cantidad) {
    saldoActual = saldoActual + cantidad;
    document.getElementById('saldo').innerText = (saldoActual);
    localStorage.setItem("saldoActual", saldoActual);
    tipoMovimiento = "Deposito";

    const movimiento = { tipoMovimiento, saldoActual, cantidad };
    let historial = JSON.parse(localStorage.getItem("historial")) || [];

    historial.push(movimiento);
    localStorage.setItem("historial", JSON.stringify(historial));

    mostrarHistorial();
}
 //tbla de historial
function mostrarHistorial() {
    const historial = document.getElementById('historial');
    const resumenes = JSON.parse(localStorage.getItem("historial")) || [];

    let tablaHistorial = `<table>
        <tr>
            <th>ㅤOperaciónㅤ</th>
            <th>ㅤSaldoㅤ</th>
            <th>ㅤMovimientoㅤ</th>
        </tr>`;

    resumenes.forEach(moved => {
        tablaHistorial += `
        <tr>
            <td>ㅤ${moved.tipoMovimiento}</td>
            <td>ㅤ$${moved.saldoActual}</td>
            <td>ㅤ$${moved.cantidad}</td>
        </tr>`;
    });

    tablaHistorial += `</table>`;

    historial.innerHTML = tablaHistorial;
}
