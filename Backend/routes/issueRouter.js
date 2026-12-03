
const express = require('express');

const {
    getIssue,
    getIssueById,
    createIssue,
    editIssue,
    deleteIssue
} = require('../controllers/issueController');

const { protect, adminOnly } = require('../middleware/AuthMiddleware');

const issueRouter = express.Router();

issueRouter.get('/', protect, getIssue);
issueRouter.get('/:id', protect, getIssueById);
issueRouter.post('/', protect, createIssue);
issueRouter.put('/:id', protect, adminOnly, editIssue);
issueRouter.delete('/:id', protect, adminOnly, deleteIssue);

module.exports = issueRouter;
