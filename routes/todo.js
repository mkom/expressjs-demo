
// To-Do routes for demonstration purposes
// All routes are protected by JWT middleware (verifyToken)
// Only basic CRUD is implemented; no user association or persistence

import { Router } from 'express';
const router = Router();
import { createTodo, getTodos, updateTodo, deleteTodo } from '../controllers/todoController.js';
import verifyToken from '../middleware/verifyToken.js';

// POST /api/todos
// Creates a new todo item
router.post('/', verifyToken, createTodo);

// GET /api/todos
// Returns all todo items
router.get('/', verifyToken, getTodos);

// PATCH /api/todos/:id
// Updates specific fields of a todo item by id
router.patch('/:id', verifyToken, updateTodo);

// DELETE /api/todos/:id
// Deletes a todo item by id
router.delete('/:id', verifyToken, deleteTodo);

// Export router for use in main app
export default router;
