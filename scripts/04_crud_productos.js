// Operaciones CRUD de productos
// Modelo documental embebido

var p = db.getSiblingDB("huertohogar").productos;

// ===== CREATE: CREAR PRODUCTOS =====

// 1. Insertar un producto
p.insertOne({
  _id: "PROD009",
  nombre: "Producto de Prueba",
  categoria: "Pruebas",
  precio: 1000,
  stock: 5
});

// 2. Insertar varios productos
p.insertMany([
  {
    _id: "TEST001",
    nombre: "Producto Temporal A",
    categoria: "Pruebas",
    precio: 500,
    stock: 5
  },
  {
    _id: "TEST002",
    nombre: "Producto Temporal B",
    categoria: "Pruebas",
    precio: 800,
    stock: 10
  }
]);

// ===== READ: CONSULTAR PRODUCTOS =====

// 3. Consultar todos los productos
p.find();

// 4. Consultar un producto por identificador
p.findOne({ _id: "PROD001" });

// 5. Productos con precio mayor a 2000
p.find({ precio: { $gt: 2000 } });

// 6. Productos con precio menor a 1000
p.find({ precio: { $lt: 1000 } });

// 7. Frutas frescas con stock mayor a 100
p.find({
  $and: [
    { categoria: "Frutas Frescas" },
    { stock: { $gt: 100 } }
  ]
});

// 8. Productos lacteos o con precio mayor a 4000
p.find({
  $or: [
    { categoria: "Productos Lacteos" },
    { precio: { $gt: 4000 } }
  ]
});

// 9. Productos cuyo precio no supera los 2000
p.find({
  precio: { $not: { $gt: 2000 } }
});

// ===== UPDATE: ACTUALIZAR PRODUCTOS =====

// 10. Cambiar el precio de Manzana Fuji
p.updateOne(
  { _id: "PROD001" },
  { $set: { precio: 1350 } }
);

// 11. Destacar todos los productos de frutas frescas
p.updateMany(
  { categoria: "Frutas Frescas" },
  { $set: { destacado: true } }
);

// 12. Aumentar el stock general de Miel Organica
p.updateOne(
  { _id: "PROD002" },
  { $inc: { stock: 20 } }
);

// 13. Agregar una sucursal al arreglo embebido
p.updateOne(
  { _id: "PROD001" },
  {
    $push: {
      sucursales: {
        codigo: "SUC003",
        ciudad: "Valparaíso",
        stock: 0
      }
    }
  }
);

// 14. Modificar una sucursal con el operador posicional $
p.updateOne(
  {
    _id: "PROD001",
    "sucursales.codigo": "SUC003"
  },
  {
    $set: { "sucursales.$.stock": 10 }
  }
);

// 15. Retirar la sucursal del arreglo
p.updateOne(
  { _id: "PROD001" },
  {
    $pull: {
      sucursales: { codigo: "SUC003" }
    }
  }
);

// 16. Reemplazar el producto temporal
p.replaceOne(
  { _id: "PROD009" },
  {
    nombre: "Producto de Prueba Actualizado",
    categoria: "Pruebas",
    precio: 2000,
    stock: 10,
    activo: true,
    caracteristicas: {
      origen: "Chile",
      unidad_medida: "unidad"
    }
  }
);

// Verificar el reemplazo
p.findOne({ _id: "PROD009" });

// ===== DELETE: ELIMINAR PRODUCTOS =====

// 17. Eliminar un producto de prueba
p.deleteOne({ _id: "PROD009" });

// 18. Eliminar varios productos de prueba
p.deleteMany({ categoria: "Pruebas" });

// 19. Consultar el catalogo final
p.find();

// Verificar que quedan ocho productos
p.countDocuments({});
