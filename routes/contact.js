const express = require('express');
const { createContact, getContact, deleteContact } = require('../controllers/contact');
const router = express.Router();
 const validateRequired = require('../middlewares/validateRequired');
 verifyToken = require('../middlewares/verifyToken_v1');

// Contact routes   

router.get('/',verifyToken, getContact);
router.post('/', validateRequired('Contact'), createContact);
router.delete('/:id',deleteContact);

module.exports = router;