const path = require('path')

// apenas o nome do arquivo atual
console.log(path.basename(__filename));

// nome do diretório atual
console.log(path.dirname(__filename));

// Extensao do arquivo
console.log(path.extname(__filename));

// Criar Objeto Path
console.log(path.parse(__filename));

// Juntas Caminhos de Arquivos
console.log(path.join(__dirname, "teste", "teste.html"));