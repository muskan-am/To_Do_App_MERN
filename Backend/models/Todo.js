const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
    {
        title: { //kaam ka naam
            type: String,
            required: true
        },
        completed: {   //done / pending
            type: Boolean,
            default: false
        },
        user: {  //owner (JWT se aata hai)
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',  //Kis user ka todo hai
            required: true
        }
    },
    {
        timestamps: true  //createdAt, updatedAt auto
    }
);

module.exports = mongoose.model('Todo', todoSchema);