# HuertoHogar - Evaluación Parcial 3 (BDY1103)

Modelo de datos no relacional **documental y embebido** en MongoDB, manipulado con operaciones CRUD.

## Estructura

| Carpeta | Contenido |
|---|---|
| `scripts/` | Carga de datos y operaciones CRUD |
| `docs/` | Informe y presentación |
| `capturas/` | Pantallazos de las pruebas |

## Scripts

| Archivo | Qué hace | Responsable |
|---|---|---|
| `01_datos.js` | Borra y vuelve a crear las colecciones con los datos | Bryam |
| `02_crud_create_update.js` | insertOne, insertMany, updateOne, updateMany, $set, $inc, $push, $pull, $, replaceOne | Bryam |
| `03_crud_read_delete.js` | find, findOne, $gt, $lt, $and, $or, $not, deleteOne, deleteMany | Jazmín |

## Cómo cargar los datos

1. Tener MongoDB Community Server instalado y el servicio iniciado.
2. Abrir MongoDB Compass y conectar a `mongodb://localhost:27017`.
3. Abrir la consola `_MONGOSH`.
4. Pegar **todo** el contenido de `scripts/01_datos.js` y presionar Enter.
5. Debe responder: `{ productos: 9, clientes: 4, pedidos: 4 }`

Se puede ejecutar las veces que se quiera: siempre deja los datos como al principio.

## Modelo

| Colección | Documento | Embebido |
|---|---|---|
| `productos` | `_id` = código (`"FR001"`) | `categoria`, `atributos` |
| `clientes` | `_id` = número | `direcciones` |
| `pedidos` | `_id` = número | `cliente`, `sucursal`, `items`, `historial_estados` |

## Reglas para los dos

- Usar los mismos nombres de colecciones, campos e `_id`.
- Los `_id` los definimos nosotros.
- No usar `$lookup`: el modelo es solo embebido.
- Antes de las pruebas, volver a cargar `01_datos.js`.
- Hacer `git pull` antes de trabajar.
- No editar el mismo archivo Word al mismo tiempo.
