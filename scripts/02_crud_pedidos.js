// HuertoHogar - Evaluacion 3 - 02: CRUD de pedidos, "la vida de un pedido" (Bryam)
// Cargar antes 01_datos.js. Pegar UNA instruccion a la vez, en este orden.

var p = db.getSiblingDB("huertohogar").pedidos;

// ===== CREATE: llegan pedidos nuevos =====
// 1) insertOne
p.insertOne({ _id: 5, cliente: { nombre: "Camila Rojas", ciudad: "Valparaiso" }, estado: "PENDIENTE", items: [ { producto: "Leche Entera", cantidad: 2, precio: 1100 } ], total: 2200 });
// 2) insertMany
p.insertMany([ { _id: 6, cliente: { nombre: "Diego Perez", ciudad: "Santiago" }, estado: "ANULADO", items: [ { producto: "Platanos Cavendish", cantidad: 3, precio: 800 } ], total: 2400 }, { _id: 7, cliente: { nombre: "Ana Silva", ciudad: "Villarrica" }, estado: "ANULADO", items: [ { producto: "Pimientos Tricolores", cantidad: 1, precio: 1500 } ], total: 1500 } ]);

// ===== READ: consultamos los pedidos =====
// 3) find: todos
p.find();
// 4) findOne: un pedido completo
p.findOne({ _id: 1 });
// 5) $gt: pedidos de mas de 5000
p.find({ total: { $gt: 5000 } });
// 6) $lt: pedidos de menos de 2000
p.find({ total: { $lt: 2000 } });
// 7) $and: pendientes Y de mas de 5000
p.find({ $and: [ { estado: "PENDIENTE" }, { total: { $gt: 5000 } } ] });
// 8) $or: enviados O de Santiago
p.find({ $or: [ { estado: "ENVIADO" }, { "cliente.ciudad": "Santiago" } ] });
// 9) $not: los que NO estan pendientes
p.find({ estado: { $not: { $eq: "PENDIENTE" } } });

// ===== UPDATE: el pedido 5 cambia =====
// 10) $push: la clienta agrega un producto
p.updateOne({ _id: 5 }, { $push: { items: { producto: "Miel Organica", cantidad: 1, precio: 5000 } } });
// 11) $inc: sumamos ese producto al total (queda 7200)
p.updateOne({ _id: 5 }, { $inc: { total: 5000 } });
// 12) $ (posicional): cambia la cantidad de la leche a 3 (total 8300)
p.updateOne({ _id: 5, "items.producto": "Leche Entera" }, { $set: { "items.$.cantidad": 3 }, $inc: { total: 1100 } });
// 13) $pull: quita la miel (total 3300)
p.updateOne({ _id: 5 }, { $pull: { items: { producto: "Miel Organica" } }, $inc: { total: -5000 } });
// 14) $set: el pedido se envia
p.updateOne({ _id: 5 }, { $set: { estado: "ENVIADO" } });
// verificar el pedido 5
p.findOne({ _id: 5 });
// 15) updateMany: todos los pendientes pasan a preparacion
p.updateMany({ estado: "PENDIENTE" }, { $set: { estado: "EN PREPARACION" } });
// 16) replaceOne: se reemplaza el pedido 2 completo
p.replaceOne({ _id: 2 }, { cliente: { nombre: "Ignacio Reyes", ciudad: "Puerto Montt" }, estado: "ANULADO", items: [], total: 0 });

// ===== DELETE: limpiamos =====
// 17) deleteOne
p.deleteOne({ _id: 5 });
// 18) deleteMany: se borran todos los anulados
p.deleteMany({ estado: "ANULADO" });
// resultado final
p.find();
