const mongoose = require("mongoose")

const SnapshotSchema = new mongoose.Schema({
    source: String,
    products: Array,
    createdAt: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("Snapshot", SnapshotSchema)
