// Modelo documental embebido

var hh = db.getSiblingDB("huertohogar");

// Insertar el primer producto
hh.productos.insertOne({
  _id: "PROD001",
  codigo: "FR001",
  nombre: "Manzana Fuji",
  categoria: "Frutas Frescas",
  precio: 1200,
  stock: 148,
  activo: true,
  caracteristicas: {
    origen: "Chile",
    variedad: "Fuji",
    unidad_medida: "kg"
  },
  sucursales: [
    { codigo: "SUC001", ciudad: "Santiago", stock: 80 },
    { codigo: "SUC002", ciudad: "Concepción", stock: 68 }
  ]
});

// Insertar los otros siete productos
hh.productos.insertMany([
  {
    _id: "PROD002",
    codigo: "OR001",
    nombre: "Miel Organica",
    categoria: "Productos Organicos",
    precio: 5000,
    stock: 35,
    activo: true,
    caracteristicas: {
      origen: "Chile",
      presentacion: "500 gramos",
      unidad_medida: "frasco"
    },
    sucursales: [
      { ciudad: "Santiago", stock: 20 },
      { ciudad: "Concepcion", stock: 15 }
    ]
  },
  {
    _id: "PROD003",
    codigo: "FR002",
    nombre: "Naranjas Valencia",
    categoria: "Frutas Frescas",
    precio: 1000,
    stock: 100,
    activo: true,
    caracteristicas: {
      origen: "Chile",
      unidad_medida: "kg"
    },
    sucursales: [
      { ciudad: "Santiago", stock: 100 }
    ]
  },
  {
    _id: "PROD004",
    codigo: "OR002",
    nombre: "Quinua Organica",
    categoria: "Productos Organicos",
    precio: 3500,
    stock: 40,
    activo: true,
    caracteristicas: {
      origen: "Chile",
      unidad_medida: "kg"
    },
    sucursales: [
      { ciudad: "Santiago", stock: 40 }
    ]
  },
  {
    _id: "PROD005",
    codigo: "VE001",
    nombre: "Espinacas Frescas",
    categoria: "Verduras Organicas",
    precio: 700,
    stock: 90,
    activo: true,
    caracteristicas: {
      origen: "Chile",
      unidad_medida: "gramos"
    },
    sucursales: [
      { ciudad: "Santiago", stock: 90 }
    ]
  },
  {
    _id: "PROD006",
    codigo: "LA001",
    nombre: "Leche Entera",
    categoria: "Productos Lacteos",
    precio: 1100,
    stock: 120,
    activo: true,
    caracteristicas: {
      contenido: "1 litro",
      conservacion: "Refrigerada"
    },
    sucursales: [
      { ciudad: "Santiago", stock: 120 }
    ]
  },
  {
    _id: "PROD007",
    codigo: "FR003",
    nombre: "Platanos Cavendish",
    categoria: "Frutas Frescas",
    precio: 800,
    stock: 75,
    activo: true,
    caracteristicas: {
      origen: "Chile",
      unidad_medida: "kg"
    },
    sucursales: [
      { ciudad: "Santiago", stock: 75 }
    ]
  },
  {
    _id: "PROD008",
    codigo: "VE002",
    nombre: "Pimientos Tricolores",
    categoria: "Verduras Organicas",
    precio: 1500,
    stock: 60,
    activo: true,
    caracteristicas: {
      origen: "Chile",
      unidad_medida: "unidad"
    },
    sucursales: [
      { ciudad: "Santiago", stock: 60 }
    ]
  }
]);

// Verificar la cantidad de productos
hh.productos.countDocuments({});
