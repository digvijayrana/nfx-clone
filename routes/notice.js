const express = require('express');
const {  createNotice,updateNotice,getNotice,deleteNotice} = require('../controllers/notice');
const router = express.Router();
 const validateRequired = require('../middlewares/validateRequired');

router.get('/', getNotice);
router.post('/', validateRequired('Notice'),createNotice);
router.put('/:id', updateNotice);
router.delete('/:id', deleteNotice);

module.exports = router;