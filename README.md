# Mirror Learning

Mirror Learning es un asistente de estudio frontend construido con React, Vite y JavaScript. Su interfaz está inspirada en un libro moderno: tranquila, clara y enfocada en transformar el material del estudiante en distintas formas de aprendizaje.

## Estado actual

Esta versión implementa la identidad visual, navegación, seis idiomas, roles simulados, un sistema de modales accesibles y herramientas de IA para resumir, explicar, generar preguntas y crear quizzes interactivos.

## Fuentes abiertas

El área de estudio incluye una búsqueda unificada de libros y artículos:

- Open Library para datos bibliográficos, autores, portadas y descripciones disponibles.
- Wikipedia para introducciones enciclopédicas con enlace a la fuente original.
- Project Gutenberg para libros de dominio público; Gutendex permite consultar su catálogo desde el navegador.

Cada resultado conserva la atribución y el enlace original. Mirror Learning solo incorpora texto disponible mediante estas fuentes abiertas; no intenta descargar obras protegidas desde servicios no autorizados. Si una fuente solo ofrece una ficha bibliográfica, el usuario puede abrirla y añadir únicamente un fragmento que tenga permiso de utilizar.

## Inteligencia Artificial

La integración utiliza Puter.js directamente desde el frontend. No se almacena ni expone una API key privada. Puter puede solicitar al usuario autorización o inicio de sesión para procesar una solicitud, porque el consumo de IA se administra mediante su modelo de pago por usuario.

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

## Compilar

```bash
npm run build
```

## Comprobar el código

```bash
npm run lint
npm test
```

## Autenticación académica

El inicio de sesión es una simulación frontend y no representa un sistema seguro. Cualquier correo válido permite entrar como estudiante. Para revisar el acceso visual de administrador se utiliza el correo indicado dentro del formulario de demostración. Las contraseñas no se almacenan.
