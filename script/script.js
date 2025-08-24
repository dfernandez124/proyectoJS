let ingresosObjeto = [];
let egresosObjeto = [];

function registrarIngreso() {
    let fecha = prompt("Ingrese la fecha del Ingreso");
    let concepto = prompt("Ingrese el concepto del Ingreso");
    let monto = parseFloat(prompt("Ingrese el monto del Ingreso"));

    if (fecha && concepto && !isNaN(monto)) {

        ingresosObjeto.push({ fecha, concepto, monto });
        alert("El registro de agrego correctamente");
        mostrarIngresos();

    }
    else {
        alert("verifique los datos ingresados");
    }
}

function registrarEgreso() {
    let fecha = prompt("Ingrese la fecha del Egreso");
    let concepto = prompt("Ingrese el concepto del Egreso");
    let monto = parseFloat(prompt("Ingrese el monto del Egreso"));

    if (fecha && concepto && !isNaN(monto)) {

        egresosObjeto.push({ fecha, concepto, monto });
        alert("El registro de agrego correctamente");
        mostrarEgresos();

    }
    else {
        alert("verifique los datos ingresados");
    }
}

function mostrarIngresos() {
    if (ingresosObjeto.length === 0){
        alert("No hay ningun registro de Ingresos");
        return;
    }
    else{
        let salida = "Lista de Ingresos: \n";
        for (let i=0; i< ingresosObjeto.length; i++){
            const x = ingresosObjeto[i];
            salida += i+1 + ". "+ x.fecha + "  " + x.concepto + "  $" + x.monto + "\n";
        }
        alert(salida);
        console.table("Lista de Ingresos:", ingresosObjeto)
    }
}

function mostrarEgresos() {
        if (egresosObjeto.length === 0){
        alert("No hay ningun registro de Egresos");
        return;
    }
    else{
        let salida = "Lista de Egresos: \n";
        for (let i=0; i< egresosObjeto.length; i++){
            const x = egresosObjeto[i];
            salida += i+1 + ". "+ x.fecha + "  " + x.concepto + "  $" + x.monto + "\n";
        }
        alert(salida);
        console.table("Lista de Egresos:", egresosObjeto)
    }   
}

function consultaSaldo() {
    if (ingresosObjeto.length===0 && egresosObjeto.length===0){
        alert("No hay ningun registro cargado");
    }
    else{
        let totalIngresos=0;
        let totalEgresos=0;
        for (let i=0; i<ingresosObjeto.length; i++){
            totalIngresos += ingresosObjeto[i].monto;
        }

        for (let i=0; i<egresosObjeto.length; i++){
            totalEgresos += egresosObjeto[i].monto;
        }
        saldo= totalIngresos-totalEgresos;
        alert("Su Saldo es: $"+saldo);
        console.log("Su Saldo es: $"+saldo);
    }
    
}

function menu() {
    let opcion;
    do {
        opcion = prompt("Seleccione una opcion\n" +
            "1 - Registrar Ingreso\n" +
            "2 - Registrar Egreso\n" +
            "3 - Mostrar Ingresos\n" +
            "4 - Mostrar Egresos\n" +
            "5 - Consultar saldo\n" +
            "6 - Salir"
        );
        switch (opcion) {
            case "1":
                registrarIngreso();
                break;
            case "2":
                registrarEgreso();
                break;
            case "3":
                mostrarIngresos();
                break;
            case "4":
                mostrarEgresos();
                break;
            case "5":
                consultaSaldo();
                break;
            case "6":
                alert("Gracias...Vuelva pronto");
                break;
            default:
                alert("Opcion no valida");
        }

    } while (opcion != "6")

}

menu()