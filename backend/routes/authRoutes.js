const router = require('express').Router();
const { login, createAdmin, disableAdmin, verifyFamilyAccess } = require('../controllers/authController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.post('/login', login);
router.post('/verify-family-code', verifyFamilyAccess);

router.post('/admins', auth, role(['super_admin']), createAdmin);
router.patch('/admins/:id/disable', auth, role(['super_admin']), disableAdmin);

module.exports = router;
