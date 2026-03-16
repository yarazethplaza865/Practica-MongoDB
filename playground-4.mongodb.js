use('Yara');

db.automoviles.find({ 
  año_lanzamiento: { 
    $gte: new Date("2015-01-01"), 
    $lte: new Date("2020-12-31") 
  } 
});

db.automoviles.find({ precio: { $ne: 30000 } });

db.automoviles.find({ 
  marca: { $in: ["Honda", "Toyota"] }, 
  precio: { $lt: 25000 } 
});

db.automoviles.find({ impuesto: { $exists: true } });

db.automoviles.find({ modelo: "Civic" });

db.automoviles.updateMany(
  { marca: "Honda" },
  { $set: { impuesto: 0.15 } }
);

db.automoviles.updateMany(
  { año_lanzamiento: { $lt: new Date("2018-01-01") } },
  { $mul: { precio: 1.05 } }
);

db.automoviles.updateMany(
  {},
  { $set: { disponible: true } }
);

db.automoviles.updateMany(
  {},
  { $rename: { "color": "pintura" } }
);

db.automoviles.updateMany(
  { impuesto: { $lt: 5 } },
  { $unset: { impuesto: "" } }
);