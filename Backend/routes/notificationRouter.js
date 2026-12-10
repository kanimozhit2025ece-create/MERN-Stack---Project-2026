const express = require('express');

const {
    getNotifications,
    markAsRead
} = require('../controllers/notificationController');

const { protect } = require('../middleware/AuthMiddleware');

const notificationRouter = express.Router();

notificationRouter.get('/', protect, getNotifications);

notificationRouter.put('/:id/read', protect, markAsRead);

module.exports = notificationRouter;