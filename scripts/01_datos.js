// HuertoHogar - Evaluacion 3 - 01: datos de partida de pedidos (Bryam)
// Modelo documental embebido: cada documento es un pedido completo
// (cliente, estado, items y total).
// Pegar TODO en la consola mongosh de Compass y presionar Enter.
// Se puede repetir: siempre deja los pedidos como al principio.
// Solo toca la coleccion pedidos.

var hh = db.getSiblingDB("huertohogar");
hh.pedidos.drop();

hh.pedidos.insertMany([
  { _id: 1, cliente: { nombre: "Maria Gonzalez", ciudad: "Santiago" }, estado: "ENVIADO",
    items: [ { producto: "Manzanas Fuji", cantidad: 2, precio: 1200 }, { producto: "Miel Organica", cantidad: 1, precio: 5000 } ], total: 7400 },
  { _id: 2, cliente: { nombre: "Ignacio Reyes", ciudad: "Puerto Montt" }, estado: "PENDIENTE",
    items: [ { producto: "Naranjas Valencia", cantidad: 1, precio: 1000 } ], total: 1000 },
  { _id: 3, cliente: { nombre: "Pedro Soto", ciudad: "Concepcion" }, estado: "PENDIENTE",
    items: [ { producto: "Quinua Organica", cantidad: 2, precio: 3500 } ], total: 7000 },
  { _id: 4, cliente: { nombre: "Javiera Munoz", ciudad: "Vina del Mar" }, estado: "PENDIENTE",
    items: [ { producto: "Espinacas Frescas", cantidad: 500, precio: 700 } ], total: 350000 }
]);

hh.pedidos.countDocuments();
