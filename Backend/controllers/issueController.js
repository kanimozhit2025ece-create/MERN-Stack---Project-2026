
const Issue = require('../models/Issue');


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
}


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
}


exports.createIssue = async(req, res, next) => {
    try {
        const newIssue = await Issue.create({
            ...req.body,
            user: req.user.id
        });

        const { io } = require('../server');

        io.to('admins').emit('newIssue', {
            message: 'A new issue has been reported',
            issue: newIssue
        });

        res.status(201).json(newIssue);
    }
    catch(err) {
        next(err);
    }
}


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
            {new:true}
        );

        const { io } = require('../server');

        if(oldIssue.status !== data.status) {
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
}


exports.deleteIssue = async(req, res, next) => {
    try {
        await Issue.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Issue Deleted Successfully"
        });
    }
    catch(err) {
        next(err);
    }
}
