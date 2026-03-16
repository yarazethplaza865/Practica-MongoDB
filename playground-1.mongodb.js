use('Yara'); // Asegúrate de poner el nombre de tu base de datos

db.Automoviles.bulkWrite([
  { updateMany: { filter: { marca: "Toyota" }, update: { $set: { ubicacion: [139.6917, 35.6895] } } } },
  { updateMany: { filter: { marca: "Honda" }, update: { $set: { ubicacion: [136.9066, 35.1815] } } } },
  { updateMany: { filter: { marca: "Ford" }, update: { $set: { ubicacion: [-87.6298, 41.8781] } } } },
  { updateMany: { filter: { marca: "Hyundai" }, update: { $set: { ubicacion: [126.9780, 37.5665] } } } },
  { updateMany: { filter: { marca: "Chevrolet" }, update: { $set: { ubicacion: [-85.7585, 38.2527] } } } },
  { updateMany: { filter: { marca: "Nissan" }, update: { $set: { ubicacion: [139.6503, 35.6762] } } } },
  { updateMany: { filter: { marca: { $in: ["BMW", "Mercedes", "Audi"] } }, update: { $set: { ubicacion: [11.5755, 48.1374] } } } },
  { updateMany: { filter: { marca: "Tesla" }, update: { $set: { ubicacion: [-122.4194, 37.7749] } } } },
  { updateMany: { filter: { marca: "Volkswagen" }, update: { $set: { ubicacion: [13.4050, 52.5200] } } } },
  { updateMany: { filter: { marca: "Mazda" }, update: { $set: { ubicacion: [139.6917, 35.6895] } } } },
  { updateMany: { filter: { marca: "Subaru" }, update: { $set: { ubicacion: [138.5684, 34.9697] } } } },
  { updateMany: { filter: { marca: "Kia" }, update: { $set: { ubicacion: [127.7669, 35.9078] } } } },
  { updateMany: { filter: { marca: { $in: ["Peugeot", "Renault", "Citroen"] } }, update: { $set: { ubicacion: [2.3522, 48.8566] } } } },
  { updateMany: { filter: { marca: "Fiat" }, update: { $set: { ubicacion: [12.4964, 41.9028] } } } },
  { updateMany: { filter: { marca: "Skoda" }, update: { $set: { ubicacion: [14.4378, 50.0755] } } } },
  { updateMany: { filter: { marca: "Seat" }, update: { $set: { ubicacion: [2.1734, 41.3851] } } } },
  { updateMany: { filter: { marca: "Opel" }, update: { $set: { ubicacion: [7.0116, 51.4556] } } } },
  { updateMany: { filter: { marca: "Alfa Romeo" }, update: { $set: { ubicacion: [9.1900, 45.4642] } } } },
  { updateMany: { filter: { marca: "Dacia" }, update: { $set: { ubicacion: [26.1025, 44.4268] } } } },
  { updateMany: { filter: { marca: "Mitsubishi" }, update: { $set: { ubicacion: [135.5022, 34.6937] } } } },
  { updateMany: { filter: { marca: { $in: ["Chrysler", "Dodge"] } }, update: { $set: { ubicacion: [-83.0458, 42.3314] } } } }
]);