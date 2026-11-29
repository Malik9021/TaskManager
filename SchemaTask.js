const { Schema } = require("mongoose")

const mongoose = require("mongoose")

const taskSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
})

module.exports = mongoose.model('task', taskSchema)