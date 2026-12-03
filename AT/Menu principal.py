import json
import os


coleccion = []
ARCHIVOS_DATOS = "coleccion.json"


def limpiar_pantalla():
    os.system('cls' if os.name == 'nt' else 'clear')


def añadir_elementos():
    while True:
        limpiar_pantalla()
        print("================================================")
        print("       Añadir un Nuevo Elemento       ")
        print("================================================")
        print("¿Que tipo de elementos desea añadir?")
        print("1. Libros")
        print("2. Peliculas")
        print("3. Musica")
        print("4. Regresar al Menú Principal")
        print("================================================")                       



        opcion = input ("Selecciona una opcion (1-4): ")

        if opcion == "4":
            break

        tipos = {"1": "Libros", "2": "Peliculas", "3": "Musica"} 
        if opcion in tipos:
                tipos = tipos[opcion]
                titulo = input("titulos: ")
                creador = input("Autor/Director/Artista: ")
                Genero = input("Genero: ")
                try:
                    valoracion = float(input("valoracion (0-5): "))  
                except ValueError:
                   valoracion = 0.0


                elementos = {   
                    "tipos": tipos,
                    "titulo": titulo,
                    "creador": creador,
                    "genero": Genero,
                    "valoracion": valoracion,
                }    
                coleccion.append(elementos)
                print(f"\n¡{tipos} añadido con exito!")
                input("\nPresiona Enter para continuar...")
        else:
                print("opcion no Valida.")    

def ver_elementos(lista_a_mostrar=None):
     limpiar_pantalla()
     Lista = lista_a_mostrar if lista_a_mostrar is not None else coleccion
     print("================================================")
     print("             Lista de Elementos")
     print("================================================")
     if not Lista:
          print ("La coleccion esta vacia")
     else:
          for i, item in enumerate(Lista, 1):
               print(f"{i}. [{item [ 'tipo']}] {item['titulo']} - {item['creador']}({item['genero']}) | Nota: {item['valoracion']}")
               print("================================================")
               input("\Presionar Enter para continuar...")

def buscar_elementos():
          limpiar_pantalla()
          busqueda = input ("ingresar el termino de busqueda (titulo,autor o género): ").lower()
          resultados = [e for e in coleccion if busqueda in e ['tutilo'].lower() or
                        busqueda in e['creador'].lower() or
                        busqueda in e ['genero'].lower()]
          ver_elementos(resultados)


def editar_elementos():
     ver_elementos()
