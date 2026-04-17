import { TodoModel } from "../models/todoModel.js"

export const getTodos = async (req, res) => {
  try {
    const todos = await TodoModel.getAll()
    res.json(todos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const createTodo = async (req, res) => {
  try {
    const newTodo = await TodoModel.create(req.body.title)
    res.status(201).json(newTodo)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const deleteTodo = async (req, res) => {
  try {
    await TodoModel.delete(req.params.id)
    res.json({ message: 'Deleted' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const toggleTodo = async (req, res) => {
  try {
    const updatedTodo = await TodoModel.toggleComplete(req.params.id)
    res.json(updatedTodo)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}