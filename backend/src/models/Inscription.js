const mongoose = require('mongoose');

const inscriptionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    status: {
        type: String,
        enum: ['confirmada', 'cancelada'],
        default: 'confirmada'
    },
    joinedAt: {
        type: Date,
        default: Date.now
    },
    canceledAt: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

inscriptionSchema.index({ user: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Inscription', inscriptionSchema);
