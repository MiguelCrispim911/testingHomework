# Prompts Simulados Que Pueden Haber Dado Origen Al Proyecto

Este listado contiene prompts usados para llegar al estado actual del proyecto.

## 1) Inicializacion de proyecto

"Crea un proyecto de API testing con Playwright y TypeScript. La estructura debe incluir src/clients, src/services, src/data, src/utils y tests."

## 2) Configuracion de Playwright con entorno

"Configura playwright.config.ts para usar BASE_URL desde variables de entorno con dotenv, reporter de consola y HTML, y ejecucion en chromium, firefox y webkit."

## 3) Correccion de tipos en configuracion

"Estoy viendo errores con process.env en playwright.config.ts. Corrige TypeScript para reconocer tipos de Node sin romper la configuracion actual."

## 4) Cliente API reusable

"Crea src/clients/apiClient.ts con una clase ApiClient que reciba APIRequestContext y exponga metodos get, post, put, patch y delete."

## 5) Headers y payloads flexibles

"Mejora ApiClient para aceptar headers opcionales y enviar Content-type application/json en metodos con body."

## 6) Service layer para Posts

"Crea src/services/postsService.ts usando ApiClient para encapsular endpoints de /posts, /posts/{id}, /posts/{id}/comments y operaciones CRUD."

## 7) Data layer tipado

"Crea src/data/postsData.ts con validPostData, updatedPostData e invalidPostData, usando tipos de TypeScript e inmutabilidad."

## 8) Helpers de validacion

"Crea utilidades de asercion en src/utils/expectHelpers.ts para validar status code y estructura de posts y comments."

## 9) Suite principal de pruebas API

"Crea tests/posts.spec.ts con casos GET, POST, PUT y DELETE para JSONPlaceholder usando PostsService y expectHelpers."

## 10) Cobertura de casos GET

"Incluye pruebas para: listar posts, obtener post por id, obtener comentarios por post y validar 404 para id inexistente."

## 11) Cobertura de casos POST

"Incluye pruebas para creacion de post con status 201 y validacion de title, body, userId e id de respuesta."

## 12) Cobertura de casos PUT

"Incluye pruebas para actualizar un post por id y validar que title y body reflejen los cambios esperados."

## 13) Cobertura de caso DELETE

"Agrega una prueba de eliminacion de post con validacion de status 200 y response ok."

## 14) Limpieza de pruebas de ejemplo

"Elimina tests de ejemplo de UI y deja el proyecto enfocado solo en API testing de posts."

## 15) Documentacion final del proyecto

"Genera README con arquitectura por capas, instrucciones de ejecucion, notas sobre JSONPlaceholder y resumen de los casos de prueba."

## 16) Prompts de mejora incremental

"Refactoriza sin cambiar comportamiento: mejora nombres, tipado y mensajes de asercion en los tests para que los fallos sean faciles de diagnosticar."

"Manteniendo los mismos endpoints, mejora la mantenibilidad separando client layer, service layer y data layer."

"Haz que los tests sean legibles para evaluacion tecnica: describe blocks por metodo HTTP y aserciones expresivas."
