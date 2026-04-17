import express from "express"
import cors from "cors"
import "dotenv/config"
import todoRoutes from "./routes/todoRoutes.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/todos', todoRoutes)

const PORT = process.env.PORT || 5000

app.get('/', (req, res) => {
  res.send('<h1>TaskFlow API is running...</h1><p>Use /api/todos to see data.</p>');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})