let option = prompt ("1. Registrar nueva habitacion \n 2. Listar habitacion \n 3. Buscar habitacion por numero \n 4. Cambiar estado de una habitacion \n 5. Eliminar habitacion \n 6. Salir")

function selector (option) {
    switch (option) {
        case "1":
            console.log("se eligio la opcion 1")
            break;
        case "2":
            console.log("se eligio la opcion 2")
            break;
        case "3":
            console.log("se eligio la opcion 3")
            break;
        case "4":
            console.log("se eligio la opcion 4")
            break;
        case "5":
            console.log("se eligio la opcion 5")
            break;
        case "6":
            console.log("se eligio la opcion 6")
            break;
        default:
            console.log("No se encontro esta opcion")
            break;
    }
}

function registrar(){
    
}

selector (option)