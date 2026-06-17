const mongoose = require('mongoose');


const todoSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'name should be provided']
    },
    text: {
        type: String,
        required: [true, 'text should be provided']
    }
})