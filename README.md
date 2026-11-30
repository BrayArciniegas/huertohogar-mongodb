# HuertoHogar - Evaluación Parcial 3 (BDY1103)

HuertoHogar usa un enfoque **híbrido**: la base relacional (Oracle, evaluaciones 1 y 2) y una base no relacional.
En esta evaluación se implementa **solo la parte no relacional**: un modelo **documental embebido** en MongoDB.

## Tareas

| Colección | Quién | Tarea |
|---|---|---|
| `pedidos` | Bryam | Datos, CRUD y capturas |
| `productos` | Jazmín | Datos, CRUD y capturas |

Base de datos: `huertohogar`.

## Acuerdos comunes

- Modelo embebido, sin `$lookup`.
- Los `_id` los definimos nosotros.
- Cada colección muestra: `insertOne`, `insertMany`, `find`, `findOne`, `$gt`, `$lt`, `$and`, `$or`, `$not`,
  `updateOne`, `updateMany`, `$set`, `$inc`, `$push`, `$pull`, `$` (posicional), `replaceOne`, `deleteOne`, `deleteMany`.

## Scripts de pedidos

1. Abrir MongoDB Compass, conectar a `mongodb://localhost:27017` y abrir `_MONGOSH`.
2. Pegar **todo** `scripts/01_datos.js`. Debe responder `4`.
3. De `scripts/02_crud_pedidos.js`, pegar primero la línea `var p = ...` y después **una instrucción a la vez**.

## Scripts de productos

1. Si la colección ya tiene datos, vaciarla primero: `db.getSiblingDB("huertohogar").productos.drop()`.
2. Pegar **todo** `scripts/03_datos_productos.js`. Debe responder `8`.
3. De `scripts/04_crud_productos.js`, pegar primero la línea `var p = ...` y después **una instrucción a la vez**.

## Carpetas

| Carpeta | Contenido |
|---|---|
| `scripts/` | Datos y operaciones CRUD |
| `capturas/` | Pantallazos de las pruebas |
