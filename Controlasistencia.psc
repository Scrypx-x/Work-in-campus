Algoritmo Controlasistencia
	definir variable Como Caracter
	definir num_estudiantes, asistencia, ausentes, contador Como Entero
	asistentes <- - 0
	ausentes <- - 0 
	
	
	Escribir " ********* Bienvenido a control de asistencia ********* "
	Escribir "ingrese la cantidad de estudiantes, (n):"
	leer num_estudiantes
	
	para contador <- 1 hasta num_estudiantes con paso 1 Hacer
	
	Repetir
	Escribir "ingrese asistencia para el estudiante ", contador, " (1 = asistio, 0 = no asistio):"
	leer asistencia
Si Validar_asistencia entonces
	escribir "valor ingresado no valido. Por favor, ingrese 0 o 1"
FinSi

	Si asistencia = 1 Entonces
		Escribir "asistencia de estudiante"
	SiNo
		si ausentes = 0 Entonces
			escribir "ausencia de estudiante"
		SiNo

			escribir "valor ingresado no valido. Por favor, ingrese 0 o 1"
		FinSi
	
	FinSi
Hasta Que Validar_asistencia
FinPara

si asistencia = 1 Entonces
	asistentes <- asistentes + 1
SiNo
	ausentes <- ausentes + 1
FinSi

Escribir  "--- Resumen final de asistencia ---"
Escribir "total de estudiantes registrados." num_estudiantes
Escribir "numero de asistentes:", asistentes
escribir "numero de ausentes:", ausentes
Escribir "---------------------------------------------------------"
FinAlgoritmo

