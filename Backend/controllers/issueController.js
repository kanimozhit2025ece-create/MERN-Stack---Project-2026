
const Issue = require('../models/Issue');

exports.getIssue = async(req, res, next) => {
    try {
        const data = await Issue.find();
        res.status(200).json(data);
    }
    catch(err) {
        next(err);
    }
}

exports.getIssueById = async(req, res, next) => {
    try {
        const data = await Issue.findById(req.params.id);
        res.status(200).json(data);
    }
    catch(err) {
        next(err);
    }
}

exports.createIssue = async(req, res, next) => {
    try {
        const newIssue = new Issue(req.body);
        const data = await newIssue.save();
        res.status(201).json(data);
    }
    catch(err) {
        next(err);
    }
}

exports.editIssue = async(req, res, next) => {
    try {
        const data = await Issue.findByIdAndUpdate(req.params.id, req.body, {new:true});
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
