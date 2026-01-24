const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required : true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    username:{
        type:String,
        required :true
    },
    password:{
        type:String,
        required:true,
        
    }
});


//pre('save') — Password HASHING (Signup time)
userSchema.pre('save', async function(next){
    const user = this; //current user object hai 
    // ex - Signup form bhar ke jo banda aaya wahi this hai 

    //agar password change hi nhi hua
    if(!user.isModified('password')) return;

    try{
        //salt generate
        const salt = await bcrypt.genSalt(10);

        //password hash karo
        const hashedPassword = await bcrypt.hash(user.password, salt);

        //original password replace karo
        user.password = hashedPassword;

        next();
    }catch(err){
        next(err);
    }
})



//comparePassword() — Password CHECK (Login time)
userSchema.methods.comparePassword = async function(candidatePassword){
    try{
        //user bcrypt to comapre the provided password with the hashed password
        const isMatch = await bcrypt.compare(candidatePassword,this.password);
        return isMatch;
    }catch(err){
        return err;
    }
}
//create user model
const User = mongoose.model('User', userSchema);
module.exports = User;