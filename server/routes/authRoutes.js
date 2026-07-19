const express = require('express')
const cors = require('cors')
const router = express.Router();
const {registerUser, loginUser, getAllUser} = require('../controllers/authController')
const {protect} = require('../middleware/authMiddleware')
const {admin} = require('../middleware/adminMiddleware')

router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/users',protect, admin,  getAllUser)

module.exports = router