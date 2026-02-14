const mongoose = require('mongoose');

const captionHistorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    keywords: {
        type: String,
        required: true
    },
    mood: {
        type: String,
        required: true,
        enum: ['funny', 'romantic', 'sad', 'motivational', 'professional']
    },
    platform: {
        type: String,
        required: true,
        enum: ['instagram', 'facebook', 'linkedin', 'twitter']
    },
    image: {
        type: String,
        default: null
    },
    captions: [{
        type: String
    }],
    hashtags: [{
        type: String
    }],
    emojis: [{
        type: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('CaptionHistory', captionHistorySchema);
