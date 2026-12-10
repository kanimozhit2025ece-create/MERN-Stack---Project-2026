
const Issue = require('../models/Issue');
const Notification = require('../models/Notification');
const User = require('../models/User');


exports.getIssue = async(req, res, next) => {
    try {
        let issues;

        if(req.user.role === 'admin') {
            issues = await Issue.find();
        }
        else {
            issues = await Issue.find({
                user: req.user.id
            });
        }

        res.status(200).json(issues);
    }
    catch(err) {
        next(err);
    }
};


exports.getIssueById = async(req, res, next) => {
    try {
        let issue;

        if(req.user.role === 'admin') {
            issue = await Issue.findById(req.params.id);
        }
        else {
            issue = await Issue.findOne({
                _id: req.params.id,
                user: req.user.id
            });
        }

        if(!issue) {
            return res.status(404).json({
                message: "Issue Not Found"
            });
        }

        res.status(200).json(issue);
    }
    catch(err) {
        next(err);
    }
};


exports.createIssue = async(req, res, next) => {
    try {
        const newIssue = await Issue.create({
            ...req.body,
            user: req.user.id
        });

        const admins = await User.find({
            role: 'admin'
        });

        console.log("Admin Count:", admins.length);

        const notifications = admins.map((admin) => ({
            recipient: admin._id,
            message: 'A new issue has been reported: ' + newIssue.title,
            issue: newIssue._id,
            type: 'New Issue'
        }));

        if(notifications.length > 0) {
            await Notification.insertMany(notifications);
        }

        const { io } = require('../server');

        io.to('admins').emit('newIssue', {
            message: 'A new issue has been reported',
            issue: newIssue
        });

        res.status(201).json({
            message: "Issue Created Successfully",
            issue: newIssue,
            notificationCount: notifications.length
        });
    }
    catch(err) {
        next(err);
    }
};


exports.editIssue = async(req, res, next) => {
    try {
        const oldIssue = await Issue.findById(req.params.id);

        if(!oldIssue) {
            return res.status(404).json({
                message: "Issue Not Found"
            });
        }

        const data = await Issue.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        );

        if(oldIssue.status !== data.status) {

            await Notification.create({
                recipient: oldIssue.user,
                message: 'Your issue status has been updated to ' + data.status,
                issue: data._id,
                type: 'Status Updated'
            });

            const { io } = require('../server');

            io.to(oldIssue.user.toString()).emit('issueStatusUpdated', {
                message: 'Your issue status has been updated',
                issue: data
            });
        }

        res.status(200).json(data);
    }
    catch(err) {
        next(err);
    }
};


exports.deleteIssue = async(req, res, next) => {
    try {
        const issue = await Issue.findByIdAndDelete(req.params.id);

        if(!issue) {
            return res.status(404).json({
                message: "Issue Not Found"
            });
        }

        res.status(200).json({
            message: "Issue Deleted Successfully"
        });
    }
    catch(err) {
        next(err);
    }
};
