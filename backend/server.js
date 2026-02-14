const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
const mongoose = require('mongoose');
const path = require('path');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure Multer for file uploads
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
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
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

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/caption_generator', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Import routes
const authRoutes = require('./routes/auth');
const captionRoutes = require('./routes/caption');
const historyRoutes = require('./routes/history');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/caption', captionRoutes);
app.use('/api/history', historyRoutes);

// Legacy endpoint for backward compatibility
app.post('/generate', upload.single('image'), async (req, res) => {
  try {
    const { keywords, mood, plateform } = req.body;
    const image = req.file ? req.file.filename : null;

    // Generate captions based on keywords and mood
    const captions = generateCaptions(keywords, mood, plateform);
    const hastags = generateHashtags(keywords, plateform);
    const emojis = generateEmojis(mood);

    // Save to database (optional)
    const CaptionHistory = require('./models/CaptionHistory');
    const historyEntry = new CaptionHistory({
      keywords,
      mood,
      platform: plateform,
      image,
      captions,
      hashtags: hastags,
      emojis
    });
    await historyEntry.save();

    res.json({
      success: true,
      captions,
      hastags,
      emojis,
      historyId: historyEntry._id
    });
  } catch (error) {
    console.error('Error generating caption:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to generate caption',
      message: error.message 
    });
  }
});

// Helper functions for caption generation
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

  // Add keyword-based hashtags
  keywordArray.forEach(keyword => {
    hashtags.push(`#${keyword.replace(/\s+/g, '')}`);
  });

  // Add platform-specific hashtags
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

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Backend server is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
