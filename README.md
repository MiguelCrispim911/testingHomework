# API Testing Homework - Playwright

Proyecto de pruebas API usando Playwright Test y TypeScript, orientado al recurso Posts de JSONPlaceholder.

## Objetivo

Validar operaciones principales sobre Posts:

- GET de lista y detalle
- GET de comentarios
- POST de creación
- PUT de actualización
- DELETE de eliminación

## Stack

- Playwright Test
- TypeScript
- dotenv
- Node.js

## Configuracion

1. Instalar dependencias:

```bash
npm install
```

2. Definir variable de entorno en `.env`:

```env
BASE_URL=https://jsonplaceholder.typicode.com
```

3. Ejecutar pruebas:

```bash
npm test
```

## Estructura de Capas

- Cliente HTTP reusable: `src/clients/apiClient.ts`
- Service layer del dominio Posts: `src/services/postsService.ts`
- Data layer con payloads de prueba: `src/data/postsData.ts`
- Helpers de validacion: `src/utils/expectHelpers.ts`
- Suite de pruebas API: `tests/posts.spec.ts`
- Configuracion Playwright: `playwright.config.ts`

## Diseno Tecnico

### 1) Client Layer

`ApiClient` encapsula llamadas HTTP y centraliza headers JSON para metodos con body.

Metodos disponibles:

- `get`
- `post`
- `put`
- `patch`
- `delete`

### 2) Service Layer

`PostsService` abstrae endpoints del recurso Posts:

- `getAllPosts`
- `getPostById`
- `getPostComments`
- `createPost`
- `updatePost`
- `patchPost`
- `deletePost`

### 3) Data Layer

`postsData.ts` contiene payloads reutilizables y tipados:

- `validPostData`
- `updatedPostData`
- `invalidPostData`

### 4) Validation Helpers

`expectHelpers.ts` incluye utilidades de asercion:

- `expectStatus`
- `expectPostStructure`
- `expectCommentStructure`

## Casos de Prueba Implementados

Archivo: `tests/posts.spec.ts`

- 4 pruebas GET
- 3 pruebas POST
- 2 pruebas PUT
- 1 prueba DELETE

Total: 10 pruebas API.

## Notas Importantes

- JSONPlaceholder es un API publica de simulacion. Algunos escenarios negativos de validacion de negocio pueden no comportarse como una API productiva real.
- La configuracion actual ejecuta pruebas en `chromium`, `firefox` y `webkit`.
- El reporte usa salida de consola y reporte HTML.

## Prompts Simulados (Consistentes con el Codigo Actual)

Los siguientes prompts son ejemplos realistas para llegar al estado actual del proyecto.

### Prompt 1 - Configuracion base

"Configura Playwright para API testing con TypeScript. Usa BASE_URL desde variables de entorno, carga dotenv y deja reporter en consola + html."

### Prompt 2 - Cliente API reutilizable

"Crea un ApiClient en src/clients/apiClient.ts con get, post, put, patch y delete. Agrega headers JSON por defecto en metodos con body y permite headers opcionales."

### Prompt 3 - Service layer

"Crea PostsService en src/services/postsService.ts usando ApiClient. Incluye metodos para listar posts, buscar por id, obtener comentarios, crear, actualizar, patch y eliminar."

### Prompt 4 - Data layer

"Crea src/data/postsData.ts con payloads validos e invalidos para posts, usando tipos de TypeScript e inmutabilidad para evitar mutaciones en tests."

### Prompt 5 - Helpers de validacion

"Crea helpers en src/utils/expectHelpers.ts para validar status y estructura de post/comentario. Deben soportar objeto unico y arrays."

### Prompt 6 - Suite principal de pruebas

"Genera tests API en tests/posts.spec.ts para JSONPlaceholder: GET lista, GET por id, GET comentarios, 404 para id inexistente, POST crear, PUT actualizar y DELETE eliminar. Usa PostsService y helpers."

### Prompt 7 - Limpieza del proyecto

"Elimina los tests de ejemplo de UI para dejar solo pruebas API del dominio Posts."

## Proximos Pasos Recomendados

- Agregar `npm` scripts para ejecutar solo la suite de posts.
- Agregar pipeline CI (por ejemplo GitHub Actions) para correr pruebas automaticamente.
- Extender el service layer y tests para otros recursos (users, comments, albums).
