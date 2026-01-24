//setup passport with a local authentication strategy , using a user model

const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('./models/User');

passport.use(new LocalStrategy(async (username,password,done) =>{
    try{
        const user = await User.findOne({username});
        if(!user)
            return done(null, false, {message: 'incorrect username'});
        
        const isPasswordMatch = await user.comparePassword(password);
        if(isPasswordMatch){
            return done(null, user);
        }else{
            return done(null, false, {message : 'Incorrect password'});
        }
    }catch(err){
        return done(err);
    }
}));



module.exports = passport;