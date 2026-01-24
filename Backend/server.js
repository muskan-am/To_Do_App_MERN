const express = require('express');
require('dotenv').config();
const app = express();
const  db = require('./db');


const bodyParser = require('body-parser');
app.use(bodyParser.json()); //req.body se data extract karta hai

//logging middleware function
const logRequest = (req, res, next)=>{
    console.log(`[${new Date().toLocaleString()}] Request made to : ${req.originalUrl}`);
    next();
}
app.use(logRequest);

//Home page Route
app.get('/', (req,res)=>{
    res.send('Hello Todo App!');
});

//Router
const todoRouter = require('./router/todoRouter');
const userRouter = require('./router/userRouter');
app.use('/', userRouter); 
app.use('/', todoRouter);


const PORT = process.env.PORT||3000; 
app.listen(PORT, ()=>{
    console.log('server running on port 3000');
});