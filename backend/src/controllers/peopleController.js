const peopleModel = require('../models/peopleModel');
const { validatePersonInput } = require('../utils/validators');

async function listPeople(req, res, next) {
  try {
    const people = await peopleModel.getAllPeople();
    res.status(200).json(people);
  } catch (err) {
    next(err);
  }
}

async function getPerson(req, res, next) {
  try {
    const person = await peopleModel.getPersonById(req.params.id);

    if (!person) {
      return res.status(404).json({ error: 'PERSON_NOT_FOUND' });
    }

    return res.status(200).json(person);
  } catch (err) {
    next(err);
  }
}

async function createPerson(req, res, next) {
  try {
    const errors = validatePersonInput(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'VALIDATION_ERROR', details: errors });
    }

    const createdPerson = await peopleModel.createPerson(req.body);
    return res.status(201).json(createdPerson);
  } catch (err) {
    next(err);
  }
}

async function updatePerson(req, res, next) {
  try {
    const errors = validatePersonInput(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'VALIDATION_ERROR', details: errors });
    }

    const updatedPerson = await peopleModel.updatePerson(req.params.id, req.body);

    if (!updatedPerson) {
      return res.status(404).json({ error: 'PERSON_NOT_FOUND' });
    }

    return res.status(200).json(updatedPerson);
  } catch (err) {
    next(err);
  }
}

async function removePerson(req, res, next) {
  try {
    const deletedPerson = await peopleModel.deletePerson(req.params.id);

    if (!deletedPerson) {
      return res.status(404).json({ error: 'PERSON_NOT_FOUND' });
    }

    return res.status(200).json({ message: 'PERSON_DELETED', person: deletedPerson });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listPeople,
  getPerson,
  createPerson,
  updatePerson,
  removePerson,
};
