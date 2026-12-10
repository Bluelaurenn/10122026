const express = require('express');
const users = require('../controllers/klinikcontroller');
const route = express.Router();

// GET /users
route.get('/', users.getUsers);
route.get('/:user_id', users.getUserById);
route.put('/:user_id', users.updateUser);

module.exports = route;