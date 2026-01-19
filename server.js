const express = require('express');
require('dotenv').config();
const app = express();
const  db = require('./db');
const passport = require('./auth');

const bodyParser = require('body-parser');
app.use(bodyParser.json()); //req.body se data extract karta hai

//middleware function
const logRequest = (req, res, next)=>{
    console.log(`[${new Date().toLocaleString()}] Request made to : ${req.originalUrl}`);
    next();
}
app.use(logRequest);

app.use(passport.initialize());
const localAuthMiddleware = passport.authenticate('local', {session:false});

app.get('/', (req,res)=>{
    res.send('Hello Todo App!');
});

app.post('/login', passport.authenticate('local', {session: false}),(req,res)=>{
    res.json({
        message:'Login successful',
        user : req.user
    })
})

//Router
const userRouter = require('./router/userRouter');
app.use('/', userRouter); 

const PORT = process.env.PORT||3000; //default 3000
//console.log('process.env.PORT=' , process.env.PORT);

app.listen(PORT, ()=>{
    console.log('server running on port 3000');
});