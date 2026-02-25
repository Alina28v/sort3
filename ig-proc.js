const sharp = require('sharp');
const [,, input, output] = process.argv;

if (!input || !output) return console.log("Потрібно: node script.js <вхід> <вихід>");

sharp(input)
  .rotate(90)
  .toFile(output)
  .then(info => console.log('Готово:', info))
  .catch(err => console.error('Помилка:', err));
