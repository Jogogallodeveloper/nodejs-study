// const { Person } = require("./person");
const dotenv = require("dotenv");

const connectToDatabase = require("./src/database/connect");

dotenv.config();

connectToDatabase();

// criando o primeiro endpoint para criar usuário no banco


//require("./modules/path");
// require('./modules/fs');
//require('./modules/http');
 require('./modules/express');

// const person = new Person("Felipe");


