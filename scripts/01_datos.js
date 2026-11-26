// =============================================================================
// HuertoHogar - Evaluacion 3 - 01: carga de datos (modelo documental EMBEBIDO)
// =============================================================================
// Como usarlo: en MongoDB Compass, abrir la consola _MONGOSH, pegar TODO este
// archivo y presionar Enter.
//
// Borra y vuelve a crear las tres colecciones, asi cada prueba parte siempre
// desde el mismo estado. Los datos vienen de la base Oracle del caso.
//
// Colecciones:
//   productos -> categoria y atributos embebidos
//   clientes  -> direcciones embebidas
//   pedidos   -> cliente, sucursal, items e historial de estados embebidos
// Los _id los definimos nosotros (indicacion del profesor).
// =============================================================================

var hh = db.getSiblingDB("huertohogar");

hh.productos.drop();
hh.clientes.drop();
hh.pedidos.drop();

hh.productos.insertMany([
  { _id: "FR001", nombre: "Manzanas Fuji", categoria: { id: 1, nombre: "Frutas Frescas" }, precio: 1200, stock: 148, unidad_medida: "kilo", activo: true,
    descripcion: "Manzanas Fuji crujientes y dulces, cultivadas en el Valle del Maule.",
    atributos: { origen: "Valle del Maule" } },
  { _id: "FR002", nombre: "Naranjas Valencia", categoria: { id: 1, nombre: "Frutas Frescas" }, precio: 1000, stock: 200, unidad_medida: "kilo", activo: true,
    descripcion: "Jugosas y ricas en vitamina C, ideales para zumos frescos.",
    atributos: { origen: "Chile", vitaminas: ["C"] } },
  { _id: "FR003", nombre: "Platanos Cavendish", categoria: { id: 1, nombre: "Frutas Frescas" }, precio: 800, stock: 250, unidad_medida: "kilo", activo: true,
    descripcion: "Platanos maduros y dulces, ricos en potasio y vitaminas.",
    atributos: { origen: "Importado", nutrientes: ["potasio", "vitaminas"] } },
  { _id: "VR001", nombre: "Zanahorias Organicas", categoria: { id: 2, nombre: "Verduras Organicas" }, precio: 900, stock: 100, unidad_medida: "kilo", activo: true,
    descripcion: "Zanahorias crujientes cultivadas sin pesticidas.",
    atributos: { origen: "Region de OHiggins", sin_pesticidas: true } },
  { _id: "VR002", nombre: "Espinacas Frescas", categoria: { id: 2, nombre: "Verduras Organicas" }, precio: 700, stock: 80, unidad_medida: "bolsa 500g", activo: true,
    descripcion: "Espinacas frescas cultivadas bajo practicas organicas.",
    atributos: { origen: "Chile", practicas_organicas: true, contenido_gr: 500 } },
  { _id: "VR003", nombre: "Pimientos Tricolores", categoria: { id: 2, nombre: "Verduras Organicas" }, precio: 1500, stock: 120, unidad_medida: "kilo", activo: true,
    descripcion: "Pimientos rojos, amarillos y verdes, ricos en antioxidantes.",
    atributos: { origen: "Chile", colores: ["rojo", "amarillo", "verde"] } },
  { _id: "PO001", nombre: "Miel Organica", categoria: { id: 3, nombre: "Productos Organicos" }, precio: 5000, stock: 49, unidad_medida: "frasco 500g", activo: true,
    descripcion: "Miel pura y organica producida por apicultores locales.",
    atributos: { origen: "Chile", productor: "Apicultores locales", contenido_gr: 500 } },
  { _id: "PO003", nombre: "Quinua Organica", categoria: { id: 3, nombre: "Productos Organicos" }, precio: 3500, stock: 60, unidad_medida: "bolsa 1kg", activo: true,
    descripcion: "Quinua organica, fuente de proteina vegetal.",
    atributos: { origen: "Chile", proteina_vegetal: true, contenido_gr: 1000 } },
  { _id: "PL001", nombre: "Leche Entera", categoria: { id: 4, nombre: "Productos Lacteos" }, precio: 1100, stock: 90, unidad_medida: "litro", activo: true,
    descripcion: "Leche entera proveniente de granjas locales.",
    atributos: { origen: "Region de Los Lagos", productor: "Granjas locales", requiere_refrigeracion: true } }
]);

hh.clientes.insertMany([
  { _id: 1, nombre: "Maria", apellido: "Gonzalez", email: "maria.gonzalez@correo.cl", telefono: "+56911111111", estado: "ACTIVO", puntos_fidelidad: 850,
    direcciones: [ { etiqueta: "principal", calle: "Los Aromos 123", ciudad: "Santiago" } ] },
  { _id: 2, nombre: "Pedro", apellido: "Soto", email: "pedro.soto@correo.cl", telefono: "+56922222222", estado: "ACTIVO", puntos_fidelidad: 200,
    direcciones: [ { etiqueta: "principal", calle: "Los Robles 45", ciudad: "Concepcion" } ] },
  { _id: 3, nombre: "Javiera", apellido: "Munoz", email: "javiera.munoz@correo.cl", telefono: "+56933333333", estado: "ACTIVO", puntos_fidelidad: 0,
    direcciones: [ { etiqueta: "principal", calle: "Av. Alemania 780", ciudad: "Vina del Mar" } ] },
  { _id: 4, nombre: "Ignacio", apellido: "Reyes", email: "ignacio.reyes@correo.cl", telefono: "+56944444444", estado: "INACTIVO", puntos_fidelidad: 50,
    direcciones: [ { etiqueta: "principal", calle: "Camino Real 12", ciudad: "Puerto Montt" } ] }
]);

hh.pedidos.insertMany([
  { _id: 1, fecha_pedido: ISODate("2026-09-14"), fecha_entrega: ISODate("2026-09-17"), estado: "ENVIADO",
    cliente: { nombre: "Maria", apellido: "Gonzalez", email: "maria.gonzalez@correo.cl" },
    sucursal: { nombre: "HuertoHogar Santiago", ciudad: "Santiago" },
    direccion_entrega: "Los Aromos 123, Santiago",
    items: [
      { codigo: "FR001", nombre: "Manzanas Fuji", cantidad: 2, precio_unitario: 1200, subtotal: 2400 },
      { codigo: "PO001", nombre: "Miel Organica", cantidad: 1, precio_unitario: 5000, subtotal: 5000 }
    ],
    subtotal: 7400, descuento: 370, total: 7030,
    historial_estados: [ { de: "PENDIENTE", a: "ENVIADO", fecha: ISODate("2026-09-14") } ] },
  { _id: 2, fecha_pedido: ISODate("2026-09-14"), estado: "PENDIENTE",
    cliente: { nombre: "Ignacio", apellido: "Reyes", email: "ignacio.reyes@correo.cl" },
    sucursal: { nombre: "HuertoHogar Puerto Montt", ciudad: "Puerto Montt" },
    direccion_entrega: "Camino Real 12, Puerto Montt",
    items: [ { codigo: "FR002", nombre: "Naranjas Valencia", cantidad: 1, precio_unitario: 1000, subtotal: 1000 } ],
    subtotal: 1000, descuento: 0, total: 1000,
    historial_estados: [] },
  { _id: 3, fecha_pedido: ISODate("2026-09-14"), estado: "PENDIENTE",
    cliente: { nombre: "Pedro", apellido: "Soto", email: "pedro.soto@correo.cl" },
    sucursal: { nombre: "HuertoHogar Concepcion", ciudad: "Concepcion" },
    direccion_entrega: "Los Robles 45, Concepcion",
    items: [],
    subtotal: 0, descuento: 0, total: 0,
    historial_estados: [] },
  { _id: 4, fecha_pedido: ISODate("2026-09-14"), estado: "PENDIENTE",
    cliente: { nombre: "Javiera", apellido: "Munoz", email: "javiera.munoz@correo.cl" },
    sucursal: { nombre: "HuertoHogar Vina del Mar", ciudad: "Vina del Mar" },
    direccion_entrega: "Av. Alemania 780, Vina del Mar",
    items: [ { codigo: "VR002", nombre: "Espinacas Frescas", cantidad: 500, precio_unitario: 700, subtotal: 350000 } ],
    subtotal: 350000, descuento: 0, total: 350000,
    historial_estados: [] }
]);

// No puede haber dos clientes con el mismo correo
hh.clientes.createIndex({ email: 1 }, { unique: true });

// Verificacion: deben aparecer 9 productos, 4 clientes y 4 pedidos
({ productos: hh.productos.countDocuments(), clientes: hh.clientes.countDocuments(), pedidos: hh.pedidos.countDocuments() })
