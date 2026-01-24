const express = require('express');
const router = express.Router();
const Todo = require('./../models/Todo');
const { jwtAuthMiddleware } = require('../jwt');

// CREATE TODO
router.post('/todos', jwtAuthMiddleware, async (req , res) =>{
    try{
        const todo = new Todo(
            {
                title : req.body.title, 
                user: req.user.id   //jwt se user id
            }
        );
        const savedTodo = await todo.save();
        res.status(200).json({savedTodo});
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
})


//GET MY TODOS
router.get('/todos', jwtAuthMiddleware, async (req,res)=>{
    try{
        const todos = await Todo.find({user: req.user.id}); //jwt ke through user id 
        res.status(200).json(todos);
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
});


//UPDATE TODO
router.put('/todos/:id', jwtAuthMiddleware, async (req, res)=>{
    try{
        const updatedTodo = await Todo.findOneAndUpdate(
            { _id:req.params.id, user:req.user.id}, //ownership check
            req.body,
            {new: true}
        );

        if(!updatedTodo) {
            return res.status(404).json({message : 'Todo not found'});
        }

        res.status(200).json(updatedTodo);
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Failed to update todo'});
    }
});


//DELECT TODO
router.delete('/todos/:id', jwtAuthMiddleware, async (req,res)=>{
    try{
        const deleteTodo = await Todo.findByIdAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if(!deleteTodo){
            return res.status(404).json({message: 'Todo not found'});
        }

        res.status(200).json({message : 'Todo delete successfully'});
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Failed to delete todo'});
    }
});


module.exports = router;
