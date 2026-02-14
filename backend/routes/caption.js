const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const CaptionHistory = require('../models/CaptionHistory');

// Configure Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png|gif/;
        const mimetype = filetypes.test(file.mimetype);
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

        if (mimetype && extname) {
            return cb(null, true);
        }
        cb(new Error('Only image files are allowed!'));
    }
});

// Generate caption endpoint
router.post('/generate', upload.single('image'), async (req, res) => {
    try {
        const { keywords, mood, plateform, userId } = req.body;
        const image = req.file ? req.file.filename : null;

        if (!keywords || !mood || !plateform) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields: keywords, mood, or plateform'
            });
        }

        // Generate captions
        const captions = generateCaptions(keywords, mood, plateform);
        const hashtags = generateHashtags(keywords, plateform);
        const emojis = generateEmojis(mood);

        // Save to database
        const historyEntry = new CaptionHistory({
            userId: userId || null,
            keywords,
            mood,
            platform: plateform,
            image,
            captions,
            hashtags,
            emojis
        });

        await historyEntry.save();

        res.json({
            success: true,
            captions,
            hastags: hashtags, // Keep original spelling for backward compatibility
            emojis,
            historyId: historyEntry._id
        });
    } catch (error) {
        console.error('Caption generation error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to generate caption',
            error: error.message
        });
    }
});

// Helper functions
function generateCaptions(keywords, mood, platform) {
    const keywordArray = keywords.split(',').map(k => k.trim());
    const captions = [];

    const moodPrefixes = {
        funny: ['😂 ', '🤣 ', 'LOL! ', 'Haha! '],
        romantic: ['💕 ', '❤️ ', '🌹 ', '💖 '],
        sad: ['😢 ', '💔 ', '😔 ', '🥺 '],
        motivational: ['💪 ', '🔥 ', '⚡ ', '🚀 '],
        professional: ['📊 ', '💼 ', '🎯 ', '✨ ']
    };

    const templates = [
        `${moodPrefixes[mood][0]}${keywordArray.join(', ')} - making memories that last forever!`,
        `Living my best life with ${keywordArray.join(' and ')} ${moodPrefixes[mood][1]}`,
        `${moodPrefixes[mood][2]}${keywordArray[0]} vibes all day! Can't get enough of this!`,
        `Just another day of ${keywordArray.join(', ')} and good times ${moodPrefixes[mood][3]}`,
        `${keywordArray.join(' + ')} = Perfect combination! ${moodPrefixes[mood][0]}`
    ];

    return templates.slice(0, 3);
}

function generateHashtags(keywords, platform) {
    const keywordArray = keywords.split(',').map(k => k.trim());
    const hashtags = [];

    keywordArray.forEach(keyword => {
        hashtags.push(`#${keyword.replace(/\s+/g, '')}`);
    });

    const platformTags = {
        instagram: ['#instagood', '#photooftheday', '#instagram', '#instadaily', '#like4like'],
        facebook: ['#facebook', '#fbpost', '#socialmedia', '#trending'],
        linkedin: ['#linkedin', '#professional', '#networking', '#career', '#business'],
        twitter: ['#twitter', '#trending', '#viral', '#x']
    };

    hashtags.push(...platformTags[platform].slice(0, 3));

    return hashtags.slice(0, 8);
}

function generateEmojis(mood) {
    const moodEmojis = {
        funny: ['😂', '🤣', '😄', '😆', '😁', '🙃', '😜', '🤪'],
        romantic: ['❤️', '💕', '💖', '💗', '💓', '💝', '🌹', '😍'],
        sad: ['😢', '😭', '💔', '😔', '🥺', '😞', '😪', '😿'],
        motivational: ['💪', '🔥', '⚡', '🚀', '🎯', '💯', '🏆', '⭐'],
        professional: ['💼', '📊', '🎯', '✨', '📈', '👔', '💻', '🏢']
    };

    return moodEmojis[mood].slice(0, 6);
}

module.exports = router;
