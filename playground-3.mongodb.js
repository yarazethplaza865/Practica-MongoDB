// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use('Yara');

// Create a new document in the collection.
db.getCollection('Automoviles').insertMany([
    { marca: "Toyota", modelo: "Corolla", año_lanzamiento: new Date("2018-01-01"), precio: 18000, impuesto: 1800, color: "blanco" },

  { marca: "Toyota", modelo: "Corolla", año_lanzamiento: new Date("2020-01-01"), precio: 20000, impuesto: 2000, color: "plata" },

  { marca: "Toyota", modelo: "Camry", año_lanzamiento: new Date("2019-01-01"), precio: 24000, impuesto: 2400, color: "negro" },

  { marca: "Honda", modelo: "Civic", año_lanzamiento: new Date("2017-01-01"), precio: 17000, impuesto: 1700, color: "rojo" },

  { marca: "Honda", modelo: "Accord", año_lanzamiento: new Date("2021-01-01"), precio: 26000, impuesto: 2600, color: "azul" },

  { marca: "Ford", modelo: "Focus", año_lanzamiento: new Date("2016-01-01"), precio: 16000, impuesto: 1600, color: "blanco" },

  { marca: "Ford", modelo: "Fusion", año_lanzamiento: new Date("2019-01-01"), precio: 22000, impuesto: 2200, color: "gris" },

  { marca: "Chevrolet", modelo: "Malibu", año_lanzamiento: new Date("2020-01-01"), precio: 23000, impuesto: 2300, color: "negro" },

  { marca: "Chevrolet", modelo: "Impala", año_lanzamiento: new Date("2018-01-01"), precio: 21000, impuesto: 2100, color: "rojo" },

  { marca: "Nissan", modelo: "Altima", año_lanzamiento: new Date("2017-01-01"), precio: 19000, impuesto: 1900, color: "azul" },

  { marca: "Nissan", modelo: "Sentra", año_lanzamiento: new Date("2022-01-01"), precio: 21000, impuesto: 2100, color: "plata" },

  { marca: "Hyundai", modelo: "Elantra", año_lanzamiento: new Date("2020-01-01"), precio: 18000, impuesto: 1800, color: "blanco" },

  { marca: "Hyundai", modelo: "Sonata", año_lanzamiento: new Date("2019-01-01"), precio: 22000, impuesto: 2200, color: "gris" },

  { marca: "Kia", modelo: "Forte", año_lanzamiento: new Date("2021-01-01"), precio: 19000, impuesto: 1900, color: "negro" },

  { marca: "Kia", modelo: "Optima", año_lanzamiento: new Date("2022-01-01"), precio: 24000, impuesto: 2400, color: "azul" },

  { marca: "Volkswagen", modelo: "Passat", año_lanzamiento: new Date("2018-01-01"), precio: 23000, impuesto: 2300, color: "blanco" },

  { marca: "Volkswagen", modelo: "Jetta", año_lanzamiento: new Date("2016-01-01"), precio: 17000, impuesto: 1700, color: "rojo" },

  { marca: "Mazda", modelo: "Mazda3", año_lanzamiento: new Date("2019-01-01"), precio: 20000, impuesto: 2000, color: "gris" },

  { marca: "Mazda", modelo: "Mazda6", año_lanzamiento: new Date("2020-01-01"), precio: 24000, impuesto: 2400, color: "negro" },

  { marca: "Subaru", modelo: "Impreza", año_lanzamiento: new Date("2017-01-01"), precio: 19000, impuesto: 1900, color: "azul" },

  { marca: "Subaru", modelo: "Legacy", año_lanzamiento: new Date("2022-01-01"), precio: 25000, impuesto: 2500, color: "blanco" },

  { marca: "BMW", modelo: "3 Series", año_lanzamiento: new Date("2018-01-01"), precio: 35000, impuesto: 3500, color: "negro" },

  { marca: "BMW", modelo: "5 Series", año_lanzamiento: new Date("2019-01-01"), precio: 45000, impuesto: 4500, color: "plata" },

  { marca: "Mercedes", modelo: "C-Class", año_lanzamiento: new Date("2020-01-01"), precio: 42000, impuesto: 4200, color: "gris" },

  { marca: "Mercedes", modelo: "E-Class", año_lanzamiento: new Date("2021-01-01"), precio: 52000, impuesto: 5200, color: "blanco" },

  { marca: "Audi", modelo: "A4", año_lanzamiento: new Date("2017-01-01"), precio: 39000, impuesto: 3900, color: "azul" },

  { marca: "Audi", modelo: "A6", año_lanzamiento: new Date("2019-01-01"), precio: 46000, impuesto: 4600, color: "negro" },

  { marca: "Lexus", modelo: "IS", año_lanzamiento: new Date("2020-01-01"), precio: 40000, impuesto: 4000, color: "rojo" },

  { marca: "Lexus", modelo: "ES", año_lanzamiento: new Date("2021-01-01"), precio: 48000, impuesto: 4800, color: "plata" },

  { marca: "Tesla", modelo: "modelo 3", año_lanzamiento: new Date("2022-01-01"), precio: 50000, impuesto: 5000, color: "blanco" },

  { marca: "Tesla", modelo: "modelo S", año_lanzamiento: new Date("2020-01-01"), precio: 75000, impuesto: 7500, color: "negro" },

  { marca: "Volvo", modelo: "S60", año_lanzamiento: new Date("2018-01-01"), precio: 34000, impuesto: 3400, color: "gris" },

  { marca: "Volvo", modelo: "S90", año_lanzamiento: new Date("2019-01-01"), precio: 46000, impuesto: 4600, color: "blanco" },

  { marca: "Peugeot", modelo: "508", año_lanzamiento: new Date("2020-01-01"), precio: 31000, impuesto: 3100, color: "rojo" },

  { marca: "Renault", modelo: "Megane", año_lanzamiento: new Date("2017-01-01"), precio: 22000, impuesto: 2200, color: "azul" },

  { marca: "Fiat", modelo: "Tipo", año_lanzamiento: new Date("2021-01-01"), precio: 19000, impuesto: 1900, color: "negro" },

  { marca: "Skoda", modelo: "Octavia", año_lanzamiento: new Date("2019-01-01"), precio: 25000, impuesto: 2500, color: "gris" },

  { marca: "Skoda", modelo: "Superb", año_lanzamiento: new Date("2020-01-01"), precio: 28000, impuesto: 2800, color: "blanco" },

  { marca: "Seat", modelo: "Leon", año_lanzamiento: new Date("2018-01-01"), precio: 23000, impuesto: 2300, color: "azul" },

  { marca: "Seat", modelo: "Toledo", año_lanzamiento: new Date("2016-01-01"), precio: 20000, impuesto: 2000, color: "rojo" },

  { marca: "Opel", modelo: "Insignia", año_lanzamiento: new Date("2021-01-01"), precio: 27000, impuesto: 2700, color: "plata" },

  { marca: "Opel", modelo: "Astra", año_lanzamiento: new Date("2018-01-01"), precio: 21000, impuesto: 2100, color: "negro" },

  { marca: "Citroen", modelo: "C4", año_lanzamiento: new Date("2019-01-01"), precio: 20000, impuesto: 2000, color: "blanco" },

  { marca: "Citroen", modelo: "C5", año_lanzamiento: new Date("2020-01-01"), precio: 24000, impuesto: 2400, color: "gris" },

  { marca: "Alfa Romeo", modelo: "Giulia", año_lanzamiento: new Date("2022-01-01"), precio: 45000, impuesto: 4500, color: "rojo" },

  { marca: "Dacia", modelo: "Logan", año_lanzamiento: new Date("2017-01-01"), precio: 16000, impuesto: 1600, color: "blanco" },

  { marca: "Mitsubishi", modelo: "Lancer", año_lanzamiento: new Date("2016-01-01"), precio: 18000, impuesto: 1800, color: "negro" },

  { marca: "Chrysler", modelo: "200", año_lanzamiento: new Date("2015-01-01"), precio: 22000, impuesto: 2200, color: "azul" },

  { marca: "Dodge", modelo: "Dart", año_lanzamiento: new Date("2014-01-01"), precio: 20000, impuesto: 2000, color: "gris" }


]);
