/* 1. Módulo de Tesorería: Pago de Permisos (Cálculos y Retorno)
El vecino ingresa el monto de su permiso de circulación para saber cuánto pagará tras el descuento municipal.
Lógica: Si el monto es mayor a $70.000, el descuento es del 15%. Si es menor, es del 5%.
Regla: La Función Principal debe mostrar el total a pagar con un signo de peso ($).
 */

function calcularDescuento(monto) {

    if (monto > 70000) {
        return monto * 0.85;
    } else {
        return monto * 0.95;
    }

}

function moduloT() {
    let input =
        document.getElementById("inputTesoreria");
    let monto =
        Number(input.value);
    let total =
        calcularDescuento(monto);
    document.getElementById("result1").textContent =
        "Total a pagar: $" + total;
    input.value = "";
    container1.classList.remove("d-none");

}

/* 2. Módulo de Salud: Fila de Vacunación (Arreglos y Prioridad)
Gestión de nombres en la fila de espera del consultorio local.
Lógica: * Botón Normal: Agrega el nombre al final de la lista (push).
Botón Urgencia: Agrega el nombre al inicio de la lista (unshift).
Regla: El resultado debe mostrarse como una lista ordenada en el HTML. <ol>
 */


let pacientes = ["Joaquin", "Elizabeth", "Elisa"];

function moduloSalud() {
    let nombre = document.getElementById("input2").value;
    if (!nombre !== "") {
        pacientes.push(nombre);
    }
    let lista = "<ol>";
    for (let i = 0; i < pacientes.length; i++) {
        lista += "<li>Paciente " + (i + 1) + ": " + pacientes[i] + "</li>";
    }
    lista += "</ol>";
    document.getElementById("result2").innerHTML = lista;
    document.getElementById("container2").classList.remove("d-none");
}

function urgencia() {
    let nombre = document.getElementById("input2").value;
    if (nombre !== "") {
        pacientes.unshift(nombre);
    }
    let lista = "<ol>";
    for (let i = 0; i < pacientes.length; i++) {
        lista += "<li>Paciente " + (i + 1) + ": " + pacientes[i] + "</li>";
    }
    lista += "</ol>";
    document.getElementById("result2").innerHTML = lista;
    document.getElementById("container2").classList.remove("d-none");
}
/* 3. Módulo de Subsidios: Buscador de Beneficiarios (Ciclos e If)
Verificar si un RUT o nombre está en el listado de entrega de beneficios.
Lógica: Tener un arreglo con al menos 6 nombres. Usar un ciclo for para buscar si el dato ingresado existe en la lista.
Regla: La función debe devolver "Beneficiario Verificado" o "No registrado".
 */

let beneficiarios = ["Juan", "22-304-669-0", "Marcelo", "24-550-465-2", "Daniel", "23-493-693-0", "Ignacio", "23-450-243-0", "Luis", "21-645-341-0", "Akon", "22-432-698-1"];

function verificar(nombre) {

    for (let i = 0; i < beneficiarios.length; i++) {
        if (nombre === beneficiarios[i]) {
            return "Beneficiario Verificado";
        }
    }
    return "No registrado";

}
function moduloSub() {
    let input =
        document.getElementById("inputSub");
    let nombre =
        input.value;
    let resultado =
        verificar(nombre);
    document.getElementById("result3").textContent =
        resultado;
    input.value = "";
    container3.classList.remove("d-none");

}