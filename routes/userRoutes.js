const express = require('express');
const router = express.Router();
const User = require('../models/userModel');

router.get('/', async (req, res) => {
    const users = await User.find();
    res.send(users);
});

router.post('/create', async (req, res) => {
    const user = await User.create({
        ...req?.body || {}
    });

    res.send(user);
});

router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).send('User not found');
    }

    res.send(user);

  } catch (err) {
    console.error(err);
    res.status(400).send('Invalid ID format or server error');
  }
});

router.put('/update', async (req, res) => {
  try {

    const { id = null } = req.body || {};

    if(!id) {
      return res.status(400).send('Invalid ID format or server error');
    }

    const user = await User.findByIdAndUpdate(id, req.body, { new: true });

    res.send(user);
  } catch (err) {
    console.error(err);
    res.status(400).send('Invalid ID format or server error');
  }
});

router.delete('/delete', async (req, res) => {
  try {

    const { id = null } = req.body || {};

    if(!id) {
      return res.status(400).send('Invalid ID format or server error');
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).send('User not found');
    }

    res.send({
      message: 'User deleted successfully'
    });

  } catch (err) {
    console.error(err);
    res.status(400).send('Invalid ID format or server error');
  }
});

module.exports = router;