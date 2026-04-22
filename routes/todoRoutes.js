const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// GET all todos
router.get('/', async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// CREATE
router.post('/', async (req, res) => {
  const todo = await Todo.create({ text: req.body.text });
  res.json(todo);
});

// UPDATE
router.put('/:id', async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (req.body.text !== undefined) {
    todo.text = req.body.text;
  }

  if (req.body.completed !== undefined) {
    todo.completed = req.body.completed;
  }

  const updated = await todo.save();
  res.json(updated);
});

// DELETE
router.delete('/:id', async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;