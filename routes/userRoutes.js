const express = require('express');
const router = express.Router();
const { getAllUsers, getUserById, getStats, updatePassword } = require('../controllers/userController');
const auth = require('../middlewares/auth');
const roleCheck = require('../middlewares/roleCheck');

// Example protected route
router.get('/', auth, roleCheck('admin'), getAllUsers);
router.get('/:id', auth, roleCheck('admin'), getUserById);
router.get('/stats', auth, roleCheck('admin'), getStats); // ✅ protect this route
router.put('/update-password', updatePassword);


module.exports = router;
