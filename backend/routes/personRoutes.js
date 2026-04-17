const router = require('express').Router();
const {
  addPerson,
  updatePerson,
  getPersons,
  getPersonById,
  getFamilyTree,
  exportPersonPdf
} = require('../controllers/personController');
const auth = require('../middleware/authMiddleware');

router.get('/', getPersons);
router.get('/tree', getFamilyTree);
router.get('/:id', getPersonById);
router.get('/:id/export-pdf', exportPersonPdf);
router.post('/', auth, addPerson);
router.patch('/:id', auth, updatePerson);

module.exports = router;
