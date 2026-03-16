
use ('Yara');
db.automoviles.find({});

// 2) Mostrar todos los registros de la marca Toyota [cite: 1]
db.automoviles.find({ marca: "Toyota" });
db.automoviles.find({ año_lanzamiento: { $gt: new Date("2015-01-01") } });

// 4) Mostrar todos los registros cuyo precio de venta sea menor a 50000 [cite: 1]
db.automoviles.find({ precio: { $lt: 50000 } });

db.automoviles.insertOne({ 
  marca: "Porsche", 
  modelo: "911", 
  año_lanzamiento: new Date("2023-05-12"), 
  precio: 120000, 
  impuesto: 12000, 
  color: "amarillo" 
});

db.automoviles.insertMany([
  { marca: "Suzuki", modelo: "Swift", año_lanzamiento: new Date("2021-06-10"), precio: 15000, impuesto: 1500, color: "blanco" },
  { marca: "Jeep", modelo: "Wrangler", año_lanzamiento: new Date("2020-03-15"), precio: 45000, impuesto: 4500, color: "verde" },
  { marca: "Land Rover", modelo: "Defender", año_lanzamiento: new Date("2022-11-20"), precio: 65000, impuesto: 6500, color: "café" },
  { marca: "Mini", modelo: "Cooper", año_lanzamiento: new Date("2019-08-05"), precio: 28000, impuesto: 2800, color: "rojo" },
  { marca: "Volvo", modelo: "XC40", año_lanzamiento: new Date("2024-01-10"), precio: 40000, impuesto: 4000, color: "negro" }
]);

db.automoviles.find({ 
  año_lanzamiento: { 
    $gte: new Date("2020-01-01"), 
    $lte: new Date("2020-12-31") 
  } 
});

db.automoviles.find({ impuesto: { $gt: 1500 } });

db.automoviles.find({ color: { $in: ["azul", "negro"] } });

db.automoviles.find({ marca: { $ne: "BMW" } });