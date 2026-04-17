import { pool } from "../config/db.js"

export const TodoModel = {

  getAll: async () => {
    const result = await pool.query('SELECT * FROM todos ORDER BY id DESC')
    return result.rows
  },

  create: async (title) => {
    const result = await pool.query('INSERT INTO todos (title) VALUES ($1) RETURNING *',
      [title]
    )
    return result.rows[0]
  },

  delete: async (id) => {
    const result = await pool.query('DELETE FROM todos WHERE id=$1', [id])
    return { success: true }
  },

  toggleComplete: async (id) => {
    const result = await pool.query(
      'UPDATE todos SET completed = NOT completed WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }
}
