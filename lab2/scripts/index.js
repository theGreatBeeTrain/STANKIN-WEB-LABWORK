const express = require('express');
const router = express.Router();
const userController = require('./userController');

router.get('/users', userController.getUsers);
router.get('/users/email/:email', userController.getUserByEmail);
router.get('/users/email/:email/hash/:hash', userController.getUserByEmailNHash);
router.get('/users/name/:name', userController.getUserByName);
router.post('/users', userController.createUser);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

module.exports = router;