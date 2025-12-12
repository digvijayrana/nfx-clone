const express = require('express');
const {  createEvent,updateEvent,getEvent,deleteEvent} = require('../controllers/event');
const router = express.Router();
 const validateRequired = require('../middlewares/validateRequired');

router.get('/', getEvent);
router.post('/', validateRequired('Event'),createEvent);
router.put('/:id', updateEvent);
router.delete('/:id', deleteEvent);

module.exports = router;