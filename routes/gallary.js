const express = require('express');
const {  createGallary,updateGallary,getGallary,deleteGallary} = require('../controllers/gallary');
const router = express.Router();
 const validateRequired = require('../middlewares/validateRequired');

router.get('/', getGallary);
router.post('/', validateRequired('Gallary'),createGallary);
router.put('/:id', updateGallary);
router.delete('/:id', deleteGallary);

module.exports = router;