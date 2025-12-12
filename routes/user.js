const express = require('express');
const { createUser,login } = require('../controllers/user');
const router = express.Router();
 const validateRequired = require('../middlewares/validateRequired');

// User signup route with required fields validation
router.post('/signup', validateRequired('User'), createUser);

// User login route
router.post('/login', login);


module.exports = router;