// declarando a importacao dos modulos
const express = require('express');
const userModel = require('../src/models/user.model');
const app = express();
const path = require('path');

// definido que iremos utilizar JSON para as requisições
app.use(express.json());

// Import de EJS file 
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "src", "views"));

// defining the middle wear
app.use((req, res, next) => {
  console.log(`Request Type: ${req.method}`);
  console.log(`Content Type: ${req.headers["Content-Type"]}`);
  console.log(`Date: ${new Date()}`);

  next();
});

// metodo para enviar o HTML
app.get("/views/users", async (req, res) => {
    const users = await userModel.find({});
    
    res.render("index",{ users });
});

//metodo para buscar
app.get('/home',(req, res) => {
    res.contentType('Application/html')
    res.status(200).send("<h1>hello world</h1>");
});

// metodo para buscar os usuário do banco de dados
app.get("/users", async (req, res) => {
    try {
        const users = await userModel.find({});
        res.status(200).json(users)
    } catch (error) {
      return res.status(500).send(error.message);
    }
})

// metodo para buscar os usuário pelo ID do banco
app.get('/users/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const user = await userModel.findById(id);

        return res.status(200).json(user)
    } catch (error) {
      return res.status(500).send(error.message);
    }
})

//metodo para CREATE o usuário no banco de dados
app.post('/users',async (req, res) => {
  try {
        const user = await userModel.create(req.body);

    res.status(201).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
})

//metodo para UPDATE/PATCH usuário no banco de dados
app.patch('/users/:id',async (req, res) => {
  try {
       const id = req.params.id;

       const user = await userModel.findByIdAndUpdate(id, req.body, {new: true});

    res.status(201).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
})

//metodo para DELETE usuário no banco de dados
app.delete('/users/:id',async (req, res) => {
  try {
       const id = req.params.id;

       const user = await userModel.findByIdAndDelete(id);

    res.status(201).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
})

// definicao da porta do servidor
const port = 8080;

// confirmando que o servidor está rodando
app.listen(port, () => console.log(`Server Running on port ${port}!`));