const express = require('express');
const { registerUser, loginUser, getProfile } = require('../controllers/user.controller');
const { AuthUser } = require('../middlewares/auth.middleware');
const router = express.Router();



router.post('/signup',registerUser);
router.post('/login',loginUser);
router.get('/profile',AuthUser,getProfile);


module.exports = router;