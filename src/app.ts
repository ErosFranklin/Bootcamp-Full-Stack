import express from "express";
import { errorMiddleware } from "./middlewares/error-middleware.js";
import directorRouter from './routes/director-route.js'
import movieRouter from './routes/movie-route.js'
const app = express()

app.use(express.json())
app.use('/directors', directorRouter)
app.use('/movies', movieRouter)
app.use(errorMiddleware)

export default app