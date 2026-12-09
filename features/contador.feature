# language: es
Característica: Contador
  Como usuario quiero incrementar y reiniciar un contador

  Antecedentes:
    Dado que he abierto la aplicación

  Escenario: El contador inicia en cero
    Entonces el contador muestra 0

  Escenario: Incrementar el contador
    Cuando hago clic 3 veces en incrementar
    Entonces el contador muestra 3

  Escenario: Reiniciar el contador
    Cuando hago clic 2 veces en incrementar
    Y hago clic en reiniciar
    Entonces el contador muestra 0