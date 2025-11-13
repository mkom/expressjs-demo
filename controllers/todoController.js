

// Stored in-memory.
let todos = [];
let nextTodoId = 1;


/**
 * Creates a new todo item.
 * Expects 'title' and optional 'completed' in the request body.
 * Returns the created todo with a unique id.
 */

export function createTodo(req, res) {
  const { title, completed = false } = req.body;
  const todo = { id: nextTodoId++, title, completed };
  todos.push(todo);
  res.status(201).json(todo);
}


/**
 * Returns all todos in the in-memory array.
 */

export function getTodos(req, res) {
  res.json(todos);
}


/**
 * Updates specific fields of a todo item by id.
 * Only 'title' and 'completed' can be updated.
 * Returns 404 if the todo is not found.
 */

export function updateTodo(req, res) {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.sendStatus(404);
  const { title, completed } = req.body;
  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;
  res.json(todo);
}


/**
 * Deletes a todo item by id.
 * Returns 404 if the todo is not found.
 * Responds with 204 No Content on success.
 */

export function deleteTodo(req, res) {
  const idx = todos.findIndex(t => t.id === parseInt(req.params.id));
  if (idx === -1) return res.sendStatus(404);
  todos.splice(idx, 1);
  res.sendStatus(204);
}
