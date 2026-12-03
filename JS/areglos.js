const objeto = {
    nombre: "Joseph",
    apellido: "Ramirez",
    email: "joseph@gmail.com",
    telefono: 55446688,
    ciudad: "Ciudad Guatemala",
    pais: "Guatemala",
    activo: true
}

console.log(objeto.nombre)

let ejemplo = "hola";

let { nombre, apellido, email : correo, telefono : contacto, ciudad, pais, activo} = objeto;


console.log(apellido)


const usuarioformateado = {
    identidad: {nombre, apellido},
    contacto: {correo, contacto},
    Ubicacion: {ciudad, pais},
    activo: {...activo}
}
console.log(usuarioformateado)