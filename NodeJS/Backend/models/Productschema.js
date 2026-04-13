const mongoose = require('mongoose')

const ProductSchema = new mongoose.Schema({
    Pid : {
        type : Number,
        required : true
    },
    Name: {
        type : String,
        required : true
    }
})

module.exports = mongoose.model('Product',ProductSchema)