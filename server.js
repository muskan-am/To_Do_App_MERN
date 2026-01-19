const express = require('express');
const app = express();
const  db = require('./db');
require('dotenv').config();

const bodyParser = require('body-parser');
app.use(bodyParser.json()); //req.body se data extract karta hai

app.get('/', (req,res)=>{
    res.send('Hello Todo App!');
});

//Router
const userRouter = require('./router/userRouter');
app.use('/', userRouter); 

const PORT = process.env.PORT || 3000; //default 3000
app.listen(PORT, ()=>{
    console.log('server running on port 3000');
});