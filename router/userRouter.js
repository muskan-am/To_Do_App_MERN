const express = require('express');
const router = express.Router();
const user = require('./../models/User');

//signup router
router.post('/signup', (req, res) => {

})

//login router
router.post('/login', (req, res) => {

})


//profile router
router.post('/profile', async (req, res) => {
    try {
        const data = req.body; 
        const newUser = new user(data); 
        const response = await newUser.save();

        console.log('data saved');
        res.status(200).json(response);
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
    
})

//get profile
router.get('/profile', async(req, res) => {
    try{
        const data = await user.find();
        console.log('data fetch')
        res.status(200).json(data);
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
})


//data update
router.put('/profile/:id', async (req,res)=>{
    try{
        //extract person id through the url parameter
        const userId = req.params.id;

        //update data for the person
        const updatedUserData = req.body;

        const updatedUser = await user.findByIdAndUpdate(userId, updatedUserData, {
            new:true, //return updated document
            runValidators:true, //run mongoose validation
        });

        if(!updatedUser){
            return res.status(401).json({error:'user not found'});
        }

        //send updated user data as a json response
        res.status(200).json(updatedUser);
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
})


//delete data
router.delete('/profile/:id', async (req,res)=>{
    try{
        //extract userid through the url
        const userId = req.params.id;

        const deleteUserId = await user.findByIdAndDelete(userId);

        if(!deleteUserId){
            return res.status(401).json({error : 'person not found'});
        }
        console.log('data delete');
        res.status(200).json({message : 'person delete successfully'});
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
})

module.exports = router;






