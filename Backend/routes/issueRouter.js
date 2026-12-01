
const express = require('express');

const {
    getIssue,
    getIssueById,
    createIssue,
    editIssue,
    deleteIssue
} = require('../controllers/issueController');

const issueRouter = express.Router();

issueRouter.get('/', getIssue);
issueRouter.get('/:id', getIssueById);
issueRouter.post('/', createIssue);
issueRouter.put('/:id', editIssue);
issueRouter.delete('/:id', deleteIssue);

module.exports = issueRouter;
