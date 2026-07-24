const express = require('express');
const router = express.Router();
const { getUserProfile, updateUserProfile, uploadAvatar } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.use(protect);

router.get('/profile', getUserProfile);
router.put('/profile', updateUserProfile);
router.put('/avatar', upload.single('avatar'), uploadAvatar);

module.exports = router;
