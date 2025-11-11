const mongoose = require("mongoose")
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min:0
    },
    imageUrl: {
        type: String,
        required: true
    }
    , colors: {
        type: [String],
        default:['black']
    }
    , sale: {
        type: Number,
        default: 100,
        min:0,
        max:100
    },
    desc: {
        type: String
    },
    category:{
        type: [String],
        required: true,
        enum:["Men","Women","Babies","Home"]
    }
}, {
    timestamps: true
})
module.exports = mongoose.model("Product", productSchema)