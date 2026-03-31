## Módulo de Tesorería
# El usuario ingresa un monto de dinero y el sistema calcula un descuento:

- Si el monto es mayor a $70.000 → 15% de descuento
- Si es menor → 5% de descuento
- El resultado se muestra como el total a pagar.

 ## Módulo de Salud

- Se gestiona una lista de pacientes en espera.
- Se parte con una lista inicial (Carlos, María, Diego)
- Al ingresar un nuevo nombre, este se agrega al final de la lista
- Luego se muestra el orden actualizado de atención

## Módulo de Subsidios

- Permite verificar si una persona está registrada como beneficiaria.
- Se busca el nombre dentro de un arreglo usando un ciclo for
- Si se encuentra, sale el "Beneficiario Verificado"
- Si no, sale el "No registrado"







let pacientes = ["Carlos", "María", "Diego"];

function moduloSalud() {
    let nombre = document.getElementById("input2").value;

    if (nombre !== "") {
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

<button class="btn btn-danger" onclick="urgencia()">Urgencia</button>

function urgencia() {
    let nombre = document.getElementById("input2").value;

    if (nombre !== "") {
        pacientes.unshift(nombre); 
    }

    moduloSalud(); 
}
