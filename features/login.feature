# language: es
Característica: Inicio de sesión

  Antecedentes:
    Dado que he abierto la aplicación

  Escenario: Credenciales correctas
    Cuando escribo "ana@example.com" y "secreto123" en el formulario de login
    Y envío el formulario de login
    Entonces veo el mensaje de login "Bienvenida, ana@example.com"

  Esquema del escenario: Credenciales inválidas
    Cuando escribo "<email>" y "<password>" en el formulario de login
    Y envío el formulario de login
    Entonces veo el error de login "<error>"

    Ejemplos:
      | email           | password | error                             |
      | ana@example.com | incorrecta | Credenciales incorrectas        |
      |                 |          | Todos los campos son obligatorios |