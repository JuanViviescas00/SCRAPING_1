const mongoose = require("mongoose")

const ChangeSchema = new mongoose.Schema({
    type: String,
    product: Object,
    oldPrice: Number,
    newPrice: Number,
    percentage: Number,
    createdAt: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("Change", ChangeSchema)
