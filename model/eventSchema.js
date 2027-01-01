const mongoose = require('mongoose')

const eventSchema = new mongoose.Schema({
    fullName:{
        type: String,
        required: true
    },
    phone: {
        type: String, 
        required: true,
        maxLength: 10,
        include: [/^\d{10}$/, "Please fill a valid phone number"]
    },
    email: {
        type: String, 
        required: true,
        include: [/.+\@.+\..+/, "Please fill a valid email address"]  
    },
    amount: {
        type: Number,
        require: true
    },
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "eventOrganizer",
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "localEventUser",
        required: true
    }, 
    createdAt: {
        type: Date,
        default: Date.now
    },
    currency:{
        type: String,
        default: "ETB",
        required: true
    },
    tx_ref: {
        type: String,
        require: true,
        unique: true
    },
    status: {
        type: String,
        enum: [ 'pending', 'success', 'failed'],
        default: 'pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
}, { timestamps: true})


module.exports = mongoose.model('eventRegistration', eventSchema)