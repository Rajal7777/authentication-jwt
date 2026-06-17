const express = require('express');
const router = express.Router();
const todo = require('../controllers/todo')


router.route('/').get(todo);


module.exports = router;