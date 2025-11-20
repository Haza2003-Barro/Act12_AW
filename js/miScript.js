document.getElementById("btnMeter").addEventListener("click", meter);
document.getElementById("btnSacar").addEventListener("click", sacar);
document.addEventListener("DOMContentLoaded", mostrar);

function meter() {
    let cant = parseInt(document.getElementById("cantidad").value);

    let datos = JSON.parse(localStorage.getItem("alcancia")) || [];
    datos.push({ tipo: "Ahorro", cantidad: cant });

    localStorage.setItem("alcancia", JSON.stringify(datos));
    mostrar();
}

function sacar() {
    let ret = parseInt(document.getElementById("retiro").value);
    let datos = JSON.parse(localStorage.getItem("alcancia")) || [];
    let total = calcularTotal(datos);

    if (ret > total) {
        alert("No tienes suficiente dinero.");
        return;
    }

    datos.push({ tipo: "Retiro", cantidad: ret });
    localStorage.setItem("alcancia", JSON.stringify(datos));
    mostrar();
}

function mostrar() {
    let datos = JSON.parse(localStorage.getItem("alcancia")) || [];
    let div = document.getElementById("movimientos");
    let tabla = "<table border='1'><tr><th>Movimiento</th><th>Monto</th></tr>";

    datos.forEach(m => {
        tabla += `<tr><td>${m.tipo}</td><td>$${m.cantidad}</td></tr>`;
    });

    tabla += "</table>";
    div.innerHTML = tabla;

    document.getElementById("total").innerHTML = "$" + calcularTotal(datos);
}

function calcularTotal(arr) {
    let t = 0;
    arr.forEach(m => {
        if (m.tipo === "Ahorro") t += m.cantidad;
        else t -= m.cantidad;
    });
    return t;
}