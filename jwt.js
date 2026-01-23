const jwt = require('jsonwebtoken');

const jwtAuthMiddleware = (req, res, next) => {

    //Extract the jwt token to the request headers
    const token = req.headers.authorization.split(' ')[1];
    if(!token){
        return res.status(401).json({error : 'Unauthorized'});
    }
    try{
        //verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //Attach user information to the request object
        req.user = decoded
        next();
    }catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal server error'});
    }
}


//Function to generate jwt token
const generateToken = (userData)=>{
    //generate a new JWT token using user data 
    return jwt.sign(userData, process.env.JWT_SECRET);
}

module.exports = {jwtAuthMiddleware, generateToken};