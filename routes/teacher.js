const express = require('express');
const {  createTeacher,updateTeacher,getTeacher,deleteTeacher} = require('../controllers/teacher');
const router = express.Router();
 const validateRequired = require('../middlewares/validateRequired');

router.get('/', getTeacher);
router.post('/', validateRequired('Teacher'),createTeacher);
router.put('/:id', updateTeacher);
router.delete('/:id', deleteTeacher);

module.exports = router;