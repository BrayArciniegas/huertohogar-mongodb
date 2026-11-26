// =============================================================================
// HuertoHogar - Evaluacion 3 - 02: operaciones CREATE y UPDATE
// Responsable: Bryam Arciniegas
// =============================================================================
// Antes de empezar: cargar los datos con 01_datos.js.
// Como usarlo: en la consola _MONGOSH de Compass, pegar UN BLOQUE a la vez
// (la operacion y despues su verificacion) y presionar Enter.
// Los bloques se ejecutan en orden, de C1 a U9.
// =============================================================================

var hh = db.getSiblingDB("huertohogar");

// =============================== CREATE ======================================

// C1) insertOne: agregar un producto nuevo
hh.productos.insertOne({
  _id: "FR004", nombre: "Peras Packham", categoria: { id: 1, nombre: "Frutas Frescas" },
  precio: 1500, stock: 80, unidad_medida: "kilo", activo: true,
  atributos: { origen: "Region de OHiggins" }
});
// verificar
hh.productos.findOne({ _id: "FR004" });

// C2) insertMany: dos productos con atributos DISTINTOS (esquema flexible)
hh.productos.insertMany([
  { _id: "VR004", nombre: "Lechugas Hidroponicas", categoria: { id: 2, nombre: "Verduras Organicas" },
    precio: 950, stock: 60, unidad_medida: "unidad", activo: true,
    atributos: { origen: "Region Metropolitana", cultivo: "hidroponico" } },
  { _id: "PL002", nombre: "Yogur Natural", categoria: { id: 4, nombre: "Productos Lacteos" },
    precio: 800, stock: 40, unidad_medida: "pote 500g", activo: true,
    atributos: { origen: "Region de Los Lagos", fecha_elaboracion: ISODate("2026-11-20"), requiere_refrigeracion: true } }
]);
// verificar
hh.productos.find({ _id: { $in: ["VR004", "PL002"] } });

// C3) insertOne: un pedido completo, con cliente e items embebidos
hh.pedidos.insertOne({
  _id: 5, fecha_pedido: ISODate("2026-11-26"), estado: "PENDIENTE",
  cliente: { nombre: "Maria", apellido: "Gonzalez", email: "maria.gonzalez@correo.cl" },
  sucursal: { nombre: "HuertoHogar Santiago", ciudad: "Santiago" },
  direccion_entrega: "Los Aromos 123, Santiago",
  items: [
    { codigo: "FR001", nombre: "Manzanas Fuji", cantidad: 3, precio_unitario: 1200, subtotal: 3600 },
    { codigo: "PL001", nombre: "Leche Entera", cantidad: 2, precio_unitario: 1100, subtotal: 2200 }
  ],
  subtotal: 5800, descuento: 290, total: 5510,
  historial_estados: []
});
// verificar
hh.pedidos.findOne({ _id: 5 });

// =============================== UPDATE ======================================

// U1) updateOne + $set: cambiar el precio de un producto
hh.productos.updateOne({ _id: "FR001" }, { $set: { precio: 1300 } });
// verificar: precio 1300
hh.productos.findOne({ _id: "FR001" }, { nombre: 1, precio: 1 });

// U2) updateOne + $inc: reponer 50 unidades de stock
hh.productos.updateOne({ _id: "FR001" }, { $inc: { stock: 50 } });
// verificar: stock 198
hh.productos.findOne({ _id: "FR001" }, { nombre: 1, stock: 1 });

// U3) updateMany + $set: marcar la temporada de todas las frutas
hh.productos.updateMany({ "categoria.id": 1 }, { $set: { "atributos.temporada": "primavera" } });
// verificar
hh.productos.find({ "categoria.id": 1 }, { nombre: 1, "atributos.temporada": 1 });

// U4) updateOne + $push: agregar un item al pedido 3 (estaba vacio)
hh.pedidos.updateOne(
  { _id: 3 },
  { $push: { items: { codigo: "PO003", nombre: "Quinua Organica", cantidad: 2, precio_unitario: 3500, subtotal: 7000 } },
    $inc: { subtotal: 7000, total: 7000 } }
);
// verificar: un item, total 7000
hh.pedidos.findOne({ _id: 3 }, { items: 1, subtotal: 1, total: 1 });

// U5) updateOne + $pull: quitar la leche del pedido 5
hh.pedidos.updateOne(
  { _id: 5 },
  { $pull: { items: { codigo: "PL001" } },
    $set: { subtotal: 3600, descuento: 180, total: 3420 } }
);
// verificar: queda solo FR001, total 3420
hh.pedidos.findOne({ _id: 5 }, { items: 1, subtotal: 1, descuento: 1, total: 1 });

// U6) updateOne + $ (operador posicional): cambiar la cantidad de un item
hh.pedidos.updateOne(
  { _id: 5, "items.codigo": "FR001" },
  { $set: { "items.$.cantidad": 4, "items.$.subtotal": 4800, subtotal: 4800, descuento: 240, total: 4560 } }
);
// verificar: cantidad 4, total 4560
hh.pedidos.findOne({ _id: 5 }, { items: 1, total: 1 });

// U7) updateOne + $set + $push: cancelar un pedido y guardar el historial
hh.pedidos.updateOne(
  { _id: 2 },
  { $set: { estado: "CANCELADO" },
    $push: { historial_estados: { de: "PENDIENTE", a: "CANCELADO", fecha: ISODate("2026-11-26") } } }
);
// verificar
hh.pedidos.findOne({ _id: 2 }, { estado: 1, historial_estados: 1 });

// U8) updateOne + $push: agregar una segunda direccion a un cliente
hh.clientes.updateOne(
  { _id: 1 },
  { $push: { direcciones: { etiqueta: "trabajo", calle: "Av. Providencia 100", ciudad: "Santiago" } } }
);
// verificar: dos direcciones
hh.clientes.findOne({ _id: 1 }, { nombre: 1, direcciones: 1 });

// U9) replaceOne: reemplazar el documento COMPLETO del yogur
// (lo que no se escriba aqui desaparece; solo se conserva el _id)
hh.productos.replaceOne(
  { _id: "PL002" },
  { nombre: "Yogur Natural Sin Azucar", categoria: { id: 4, nombre: "Productos Lacteos" },
    precio: 900, stock: 40, unidad_medida: "pote 500g", activo: true,
    atributos: { sin_azucar: true } }
);
// verificar: cambio el documento entero y ya no tiene "origen"
hh.productos.findOne({ _id: "PL002" });
