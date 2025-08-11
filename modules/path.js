const path = require("path");

// Apenas o nome do arquivo atual
console.log(path.basename(__filename)); // index.js

// Nome do diretório atual
console.log(path.dirname(__filename)); // /c:/Users/Leo/minicurso-node

// Extensão do arquivo atual
console.log(path.extname(__filename)); // .js

// Criar objeto Path
console.log(path.parse(__filename));

// Juntar caminhos de arquivos
console.log(path.join(__dirname, "modules", "path.js")); // /c:/Users/Leo/minicurso-node/modules/path.js
