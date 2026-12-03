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
json.dump(conteo_generos, archivos_rep, indent = 4)   
archivos_rep.close()

print ("\n>> Reporte guardado con exito en reporte_generos.json'")
