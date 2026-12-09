# language: es
Característica: Lista de tareas

  Antecedentes:
    Dado que he abierto la aplicación

  Escenario: Agregar una tarea
    Cuando agrego la tarea "Comprar leche"
    Entonces la lista contiene "Comprar leche"
    Y el total de tareas es 1

  Escenario: Eliminar una tarea
    Cuando agrego la tarea "Pagar luz"
    Y elimino la tarea "Pagar luz"
    Entonces la lista no contiene "Pagar luz"
    Y el total de tareas es 0