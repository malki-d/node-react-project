const mongoose = require("mongoose")
const User = require("./User")
const Product = require("./Product")
const bagSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:User,
        required: true
    },
    prodId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:Product,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        default: 1,
        min: 0
    }
}, {
    timestamps: true
})
module.exports = mongoose.model("Bag", bagSchema)