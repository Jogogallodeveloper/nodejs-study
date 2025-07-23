// importa o arquivo http
const http = require('http');

// definir a porta do servidor
const port = 8080;

//criar o servidor
const server = http.createServer((req,res) => {
 if (req.url == "/home") {
    res.writeHead(200, {'content-type': "text/html" })
    res.end("<h1>home page</h1>");
 }

 if (req.url == '/users') {
    const users = [
       { name: 'John Doe',
        email: 'John@doe.com'
        },
        {
            name: 'Jane Doe',
            email: 'jane@doe.com'
        }
    ];
    res.writeHead(200, {"content-type": "application/json" });
    res.end(JSON.stringify(users));
 }
});
 
server.listen(port,() => console.log(`Rodando na porta ${port}!`));



