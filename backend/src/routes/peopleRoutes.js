const express = require('express');
const controller = require('../controllers/peopleController');

const router = express.Router();

router.get('/', controller.listPeople);
router.get('/:id', controller.getPerson);
router.post('/', controller.createPerson);
router.put('/:id', controller.updatePerson);
router.delete('/:id', controller.removePerson);

module.exports = router;
