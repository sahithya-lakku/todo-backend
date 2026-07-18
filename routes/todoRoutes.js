const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  markAsRead,
} = require('../controllers/todoController');

// All todo routes require a valid JWT
router.use(protect);

router.route('/').post(createTodo).get(getTodos);
router.route('/:id').get(getTodoById).put(updateTodo).delete(deleteTodo);
router.patch('/:id/read', markAsRead);

module.exports = router;
