import json
import os


coleccion = []
ARCHIVO = "Mi_coleccion.json"

def guardar_datos():
    archivos = open(ARCHIVO, "w")
    json.dump(coleccion, archivos, indent=4)
    archivos.close()
    print(">>Datos cargados desde el archivo JSON.")


def cargar_datos():
    global coleccion
    if os.path.exists(ARCHIVO):
        archivos = open(ARCHIVO, "r")
        coleccion = json.load(archivos)
        archivos.close()
        print(">> Datos cargados desde el archivo. ")
    else:
        print(">> No hay datos previos, iniciando coleccion vacia.")

cargar_datos()
continuar = True

while continuar:
    print("================================================")
    print("       Administrador de Nuevos Elementos       ")
    print("================================================")
    print("¿Que tipo de elementos desea añadir?")
    print("1. Añadir nuevo elemento ")
    print("2. Ver todos los elementos")
    print("3. Buscar todos los elementos")
    print("4. Editar un elemento")
    print("5. Eliminar un elemento")
    print("6. Ver elementos por categoria")
    print("7. Guardar y cargar coleccion")
    print("8. salir")
    print("================================================")

    opcion = input("Sleleccione una opcion (1-8): ")

    if opcion =="1":
        print("\n--- Añadir Elemento ---")
        print("1. Libro | 2. Peliculas | 3. Musica | 4. Regresar")
        t_op = input("Opcion: ")

        if t_op != "4":
            if t_op == "1": tipo = "libro"
            elif t_op == "2" : tipo = "Peliculas"
            else: tipo = "musica"


        titulo = input("Titulo: ")
        creador = input("Autor/Director: ")
        genero = input("Genero: ")
        Valor = input ("Valoracion: ")

        nuevo = {"tipo": tipo, "titulo": titulo, "creador": creador, "genero": genero, "valoracion": Valor}
        coleccion.append(nuevo)
        print(f"{len(coleccion)}. [{nuevo["Tipo"]}] {nuevo['Titulo']}")

        if opcion == "3":
            buscar = input("nombre del titulo a buscar: ").lower()
            for e in coleccion:
                if buscar in e['titulo'].lower():
                    print(f"Encontrado: {e['titulo']} - {e['creador']}")

        elif opcion == "4":
            idx = int(input("Número del elemento a editar: ")) - 1
            if 0 <= idx < len(coleccion):
                nuevo_t = input(f"Nuevo título (actual: {coleccion[idx]['titulo']}): ")
                if nuevo_t != "":
                    coleccion[idx]['titulo'] = nuevo_t
                    print("¡Editado!")

        elif opcion == "5":
            idx = int(input("Número del elemento a borrar: ")) - 1
            if 0 <= idx < len(coleccion):
                borrado = coleccion.pop(idx)
                print(f"Eliminado: {borrado['titulo']}")


        elif opcion == "6":
            cat = input("Categoría (Libro/Película/Música): ").lower()
            for e in coleccion:
                if e['tipo'].lower() == cat:
                    print(f"- {e['titulo']}")

        elif opcion == "7":
            accion = input("1. Guardar ahora | 2. Recargar archivo: ")
            if accion == "1":
                guardar_datos()
            else:
                 cargar_datos()

        elif opcion == "8":
             guardar_datos()
             print("¡Adiós!")
             continuar = False
        else:
            print("Opción inválida.")                 


def reporte_por_genero():
    print("\n--- Generando Reporte de generos ---")

    conteo_generos = {}

    for elemento in coleccion:
        genero = elemento ["genero"]

        if genero in conteo_generos:
            conteo_generos [genero] = conteo_generos[genero] + 1

        else:
            conteo_generos[genero] = 1

archivos_rep = open("reporte_generos.json", "w")
json.dump (conteo_generos , archivos_rep, indent = 4)   
archivos_rep.close()

print ("\n>> Reporte guardado con exito en reporte_generos.json'")
