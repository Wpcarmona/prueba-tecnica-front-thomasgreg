# Frontend – Tienda

Aplicación Angular 22 para gestionar productos, inventario, pedidos y usuarios.
Usa signals, formularios con signals (`@angular/forms/signals`), control flow (`@if`, `@for`)
y Tailwind CSS 4.

## Cómo correrlo

```bash
npm install
npm start          # http://localhost:4200, redirige /api a http://localhost:8080
npm test           # pruebas unitarias (Vitest)
npm run build
```

## Arquitectura

Cuatro capas. Cada una solo conoce a las de más adentro:

```
presentation  ->  application  ->  domain  <-  infrastructure
(pantallas)       (stores)         (modelos     (HTTP, localStorage)
                                    y puertos)
```

| Carpeta | Qué contiene |
|---|---|
| `domain/models` | Interfaces del negocio: `Product`, `Order`, `User`... |
| `domain/ports` | Contratos abstractos (`ProductRepository`, `SessionPersistence`...). Dicen **qué** se necesita, no **cómo**. |
| `application` | Stores con signals (`ProductStore`, `AuthStore`...). Guardan el estado y llaman a los puertos. |
| `infrastructure` | Adaptadores que implementan los puertos con `HttpClient` y `localStorage`. `providers.ts` es el único sitio que une puerto con adaptador. |
| `presentation` | Componentes, páginas, layout y guards. Solo hablan con los stores. |

Para cambiar HTTP por otra fuente de datos (o un mock) basta con cambiar `infrastructure/providers.ts`.

## Roles

- **CUSTOMER**: ve productos y crea/consulta sus pedidos.
- **ADMIN**: además gestiona productos, inventario, usuarios, reportes, auditoría y la ventana de descuento.

## Contrato de API esperado

Todas las rutas cuelgan de `/api`. Los errores se devuelven como `{ "message": "..." }`.
Excepto `/auth/*`, todas requieren `Authorization: Bearer <token>`.

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/login` | `{email, password}` → `{token, user}` |
| POST | `/auth/register` | `{name, email, password}` → crea un CUSTOMER |
| GET/POST | `/users` | Listar / crear (ADMIN) |
| PUT/DELETE | `/users/{id}` | Editar / eliminar (ADMIN) |
| GET | `/products` | Filtros opcionales: `name`, `category`, `minPrice`, `maxPrice`, `onlyActive` |
| POST | `/products` | Crear (ADMIN) |
| PUT/DELETE | `/products/{id}` | Editar / eliminar (ADMIN) |
| GET | `/inventory` | `[{productId, productName, quantity}]` (ADMIN) |
| PUT | `/inventory/{productId}` | `{quantity}` (ADMIN) |
| GET | `/orders` | Admin ve todos, cliente solo los suyos |
| POST | `/orders` | `{items: [{productId, quantity}]}` |
| POST | `/orders/random` | Crea un pedido aleatorio (50% de descuento si está en la ventana) |
| GET | `/reports/active-products` | Productos activos |
| GET | `/reports/top-selling-products` | Top 5 `[{productId, productName, unitsSold}]` |
| GET | `/reports/frequent-customers` | Top 5 `[{customerId, customerName, ordersCount}]` |
| GET | `/audit` | `[{id, actor, action, entity, entityId, createdAt}]` (ADMIN) |
| GET/PUT | `/settings/discount-window` | `{startsAt, endsAt}` en formato `2026-12-08T10:30` |

Un pedido devuelve: `{id, customerName, createdAt, random, items[], subtotal, discounts: [{reason, percent}], total}`.
Los descuentos los calcula **siempre el backend**.
