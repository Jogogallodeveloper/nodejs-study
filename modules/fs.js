// const { error } = require('console');
const { error } = require('console');
const fs = require('fs');
const path = require('path');

// criar pasta
fs.mkdir(path.join(__dirname, "/test"), (error) => {
    if (error) {
    return   console.log('error: ', error)
    }
    
    console.log('Pasta Criada com Sucesso' )
});

// criar um Arquivo
fs.writeFile(
    path.join(__dirname, "/test", "test.txt"),
    "'hello node!",
     (error) => {
    if (error) {
      return   console.log('Error:', error)
    }

    console.log('Arquivo Criado com Sucesso!');
    // Add Arquivo para não substituir o arquivo atual

fs.appendFile(
    path.join(__dirname, "/test", "test.txt"),
     "hello world!",
     (error) => {
    if (error) {
        return  console.log("Error: ", Error)
    }
    console.log('Arquivo modificado com sucesso')
})
});

// Add Arquivo para não substituir o arquivo atual

// fs.appendFile(
//     path.join(__dirname, "/test", "test.txt"),
//      "hello world!",
//      (error) => {
//     if (error) {
//         return  console.log("Error: ", Error)
//     }
//     console.log('Arquivo modificado com sucesso')
// })

// Ler um Arquivo
fs.readFile(
    path.join(__dirname, '/test', 'test.txt'),'utf8',
     (error, data) => {
if (error) {
    return console.log('Error: ', error)
}
console.log(data)
})
