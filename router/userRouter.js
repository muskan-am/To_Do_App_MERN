const express = require('express');
const router = express.Router();
const user = require('./../models/User');
const  {jwtAuthMiddleware, generateToken} = require('./../jwt');


//signup router
router.post('/signup', async (req, res) => {
    try{
        //Assume the request body contains the user data
        const data = req.body;

        //crete a new user documents using the mongoosemodel
        const newUser = new user(data);

        //save the new user to the database
        const response = await newUser.save();
        console.log('data saved');
        
        const payload = {
            id : response.id,
            username : response.username
        }
        console.log(JSON.stringify(payload));

        //token generate
        const token = generateToken(payload);
        console.log("Token is : ", token);

        res.status(200).json({response : response , token : token});

    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
})


//login router
router.post('/login', async (req, res) => {
    try{
        //Extract username and passeord from request body
        const {username, password} = req.body;

        //find user by username 
        const foundUser =  await user.findOne({ username });

        //if the user does not exist or password does not match, return err
        if(!foundUser || !(await foundUser.comparePassword(password))){
            return res.status(401).json({error : 'Invalid username or password'});
        }

        //generate token 
        const payload = {
            id : foundUser.id,
            username : foundUser.username
        }
        const token = generateToken(payload);

        //return token as response
        res.json({token});
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
})

//GET /profile → user apna profile dekhna
router.get('/profile',jwtAuthMiddleware, async(req, res) => {
    try{
        const userId = req.user.id; //JWT se aayi id

        const userProfile = await user.findById(userId).select('-password'); //password hide

        if(!userProfile){
            return res.status(404).json({mesaage : 'User not found'});
        }

        res.status(200).json({userProfile});
            
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
})


//PUT /profile → apna profile update karna
router.put('/profile', jwtAuthMiddleware, async (req, res) => {
    try{
        const userId = req.user.id; //jwt se id
        const updateData = req.body;

        const updatedUser = await user.findByIdAndUpdate(userId, updateData, {
            new:true, //return updated document
            runValidators:true, //run mongoose validation
        }).select('-password');

        if(!updatedUser){
            return res.status(404).json({message : 'User not found'});
        }

        res.status(200).json({message : 'Profile updated successfully', user: updatedUser});
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'internal server error'});
    }
})


//DELETE /profile → apna account delete karna
router.delete('/profile', jwtAuthMiddleware, async(req, res) => {
    try{
        const userId = req.user.id; //jwt se id
        const deletedUser = await user.findByIdAndDelete(userId);

        if(!deletedUser){
           return res.status(404).json({message : 'user not found'});
        }

        res.status(200).json({message : 'account delete successfully'});
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal server error'});
    }
})


//get profile/id
// router.get('/profile/:id', async (req, res)=>{
//     try{
//         //extract person id through the url parameter
//         const userId = req.params.id;

//         const userProfile = await user.findById(userId);
//         if(!userProfile){
//             res.status(401).json({message : 'user Not found'});
//         }

//         res.status(200).json(userProfile);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error : 'Internal server error'});
//     }
// })


//data update
// router.put('/profile/:id', async (req,res)=>{
//     try{
//         //extract person id through the url parameter
//         const userId = req.params.id;

//         //update data for the person
//         const updatedUserData = req.body;

//         const updatedUser = await user.findByIdAndUpdate(userId, updatedUserData, {
//             new:true, //return updated document
//             runValidators:true, //run mongoose validation
//         });

//         if(!updatedUser){
//             return res.status(401).json({error:'user not found'});
//         }

//         //send updated user data as a json response
//         res.status(200).json(updatedUser);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error : 'Internal server error'});
//     }
// })


//delete data
// router.delete('/profile/:id', async (req,res)=>{
//     try{
//         //extract userid through the url
//         const userId = req.params.id;

//         const deleteUserId = await user.findByIdAndDelete(userId);

//         if(!deleteUserId){
//             return res.status(401).json({error : 'person not found'});
//         }
//         console.log('data delete');
//         res.status(200).json({message : 'person delete successfully'});
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error : 'Internal server error'});
//     }
// })

module.exports = router;






