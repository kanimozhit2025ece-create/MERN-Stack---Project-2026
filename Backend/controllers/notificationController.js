const Notification = require('../models/Notification');

exports.getNotifications = async(req, res, next) => {
    try {
        const notifications = await Notification.find({
            recipient: req.user.id
        })
        .populate('issue')
        .sort({ createdAt: -1 });

        res.status(200).json(notifications);
    }
    catch(err) {
        next(err);
    }
};


exports.markAsRead = async(req, res, next) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            {
                _id: req.params.id,
                recipient: req.user.id
            },
            {
                isRead: true
            },
            {
                new: true
            }
        );

        if(!notification) {
            return res.status(404).json({
                message: "Notification Not Found"
            });
        }

        res.status(200).json({
            message: "Notification Read Successfully",
            notification
        });
    }
    catch(err) {
        next(err);
    }
};