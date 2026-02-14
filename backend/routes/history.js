const express = require('express');
const router = express.Router();
const CaptionHistory = require('../models/CaptionHistory');

// Get all caption history (with optional user filtering)
router.get('/', async (req, res) => {
    try {
        const { userId, limit = 20, page = 1 } = req.query;

        const query = userId ? { userId } : {};
        const skip = (page - 1) * limit;

        const history = await CaptionHistory.find(query)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip(skip);

        const total = await CaptionHistory.countDocuments(query);

        res.json({
            success: true,
            history,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('History fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch history',
            error: error.message
        });
    }
});

// Get single history entry by ID
router.get('/:id', async (req, res) => {
    try {
        const history = await CaptionHistory.findById(req.params.id);

        if (!history) {
            return res.status(404).json({
                success: false,
                message: 'History entry not found'
            });
        }

        res.json({
            success: true,
            history
        });
    } catch (error) {
        console.error('History fetch error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch history entry',
            error: error.message
        });
    }
});

// Delete history entry
router.delete('/:id', async (req, res) => {
    try {
        const history = await CaptionHistory.findByIdAndDelete(req.params.id);

        if (!history) {
            return res.status(404).json({
                success: false,
                message: 'History entry not found'
            });
        }

        res.json({
            success: true,
            message: 'History entry deleted successfully'
        });
    } catch (error) {
        console.error('History delete error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete history entry',
            error: error.message
        });
    }
});

// Get statistics
router.get('/stats/summary', async (req, res) => {
    try {
        const { userId } = req.query;
        const query = userId ? { userId } : {};

        const total = await CaptionHistory.countDocuments(query);

        const moodStats = await CaptionHistory.aggregate([
            { $match: query },
            { $group: { _id: '$mood', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);

        const platformStats = await CaptionHistory.aggregate([
            { $match: query },
            { $group: { _id: '$platform', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);

        res.json({
            success: true,
            stats: {
                total,
                byMood: moodStats,
                byPlatform: platformStats
            }
        });
    } catch (error) {
        console.error('Stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch statistics',
            error: error.message
        });
    }
});

module.exports = router;
