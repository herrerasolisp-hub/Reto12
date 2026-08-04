# Formulario de Registro Personal

Este proyecto procesa datos personales ingresados por un usuario (Nombre, Edad, Altura y Peso), aplicando conversiones de tipos de datos, validación y formateo de cadenas de texto en JavaScript.

## Requisitos previos

* Cualquier navegador web moderno (Google Chrome, Mozilla Firefox, Edge, Safari).

## Cómo ejecutar el programa

1. Descarga o clona este repositorio en tu equipo.
2. Abre el archivo `index.html` en tu navegador de preferencia haciendo doble clic sobre él.
3. Rellena el formulario con los datos solicitados:
   - **Nombre completo** (ej: juan carlos perez)
   - **Edad** (ej: 25)
   - **Altura** (ej: 1.75)
   - **Peso** (ej: 70.5)
4. Haz clic en el botón **"Procesar Datos"**.
5. Verás el resumen generado en la pantalla con el nombre capitalizado, iniciales, edad en días e IMC calculado.

## Funcionalidades implementadas

* **Conversión de Tipos:** Uso de `parseInt()`, `parseFloat()`, `toString()` y validaciones con `isNaN()`.
* **Manipulación de Cadenas:** Métodos `trim()`, `replace()`, `toUpperCase()`, `toLowerCase()`, `charAt()` y `slice()`.
* **Template Literals:** Concatenación e inyección directa en el HTML.