const Todo = require('../models/Todo');

exports.getTodos = async (req, res) => {
  const todos = await Todo.findAll();
  res.json(todos);
};

exports.createTodo = async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
  });

  res.status(201).json(todo);
};

exports.toggleTodo = async (req, res) => {
  const todo = await Todo.findByPk(req.params.id);

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  todo.completed = !todo.completed;
  await todo.save();

  res.json(todo);
};

exports.deleteTodo = async (req, res) => {
  const todo = await Todo.findByPk(req.params.id);

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  await todo.destroy();

  res.json({ message: 'Todo deleted' });
};