# Evaluación Final - Módulo 4: JavaScript Avanzado

## Descripción

Esta es la evaluación final del módulo 4 del bootcamp de JavaScript Avanzado. El proyecto consiste en una aplicación web que consume la API de JSONPlaceholder para gestionar información de usuarios. La aplicación permite realizar diversas operaciones como listar nombres, buscar usuarios con diferentes niveles de detalle, y mostrar información de compañías.

## Funcionalidades

La aplicación incluye las siguientes funcionalidades, accesibles a través de botones en la interfaz web:

1. **Listar Nombres**: Muestra una lista de todos los nombres de usuarios.
2. **Buscar Usuario Básico**: Permite buscar un usuario por nombre y muestra información básica (nombre, username, email).
3. **Buscar Dirección**: Busca un usuario y muestra su dirección completa (calle, suite, ciudad, código postal, coordenadas geográficas).
4. **Buscar Info Avanzada**: Busca un usuario y muestra información avanzada (teléfono, sitio web, compañía).
5. **Listar Compañías**: Muestra una lista de todas las compañías con sus frases características.
6. **Nombres Ordenados**: Lista todos los nombres de usuarios ordenados alfabéticamente.

Todas las operaciones muestran resultados en la consola del navegador.

## Tecnologías Utilizadas

- **HTML5**: Estructura básica de la página web.
- **JavaScript (ES6+)**: Lógica de la aplicación, incluyendo clases, promesas y manipulación del DOM.
- **XMLHttpRequest**: Para realizar peticiones HTTP a la API.
- **JSONPlaceholder API**: Fuente de datos de usuarios ficticios.

## Estructura del Proyecto

```
evalucacionFinal/
├── index.html          # Página principal de la aplicación
├── assets/
│   ├── js/
│   │   └── app.js      # Archivo JavaScript principal con la lógica
│   └── css/
│       └── style.css   # Estilos CSS (si se implementan)
└── README.md           # Este archivo
```

## Cómo Ejecutar

1. Abre el archivo `index.html` en un navegador web moderno (Chrome, Firefox, Edge, etc.).
2. La aplicación cargará automáticamente los datos de usuarios desde JSONPlaceholder.
3. Una vez cargados los datos, aparecerán botones en la página para ejecutar las diferentes funciones.
4. Haz clic en cualquier botón para ejecutar la función correspondiente.
5. Los resultados se mostrarán en la consola del navegador (presiona F12 para abrir las herramientas de desarrollo).

## Requisitos

- Un navegador web con soporte para JavaScript moderno.
- Conexión a internet para acceder a la API de JSONPlaceholder.

## Notas

- La aplicación utiliza XMLHttpRequest para las peticiones HTTP.
- Los datos se cargan de forma asíncrona al iniciar la aplicación.
- La interfaz se genera dinámicamente con JavaScript.
- Todas las búsquedas son insensibles a mayúsculas/minúsculas y permiten coincidencias parciales.

## Autor

Proyecto desarrollado como parte del bootcamp de JavaScript Avanzado.