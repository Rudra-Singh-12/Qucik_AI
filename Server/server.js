import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { clerkMiddleware, requireAuth } from '@clerk/express'
import AIRoutes from './Routes/AIRoutes.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './Routes/UserRoutes.js'

const app = express()

await connectCloudinary()

app.use(cors())
app.use(express.json())
app.use(clerkMiddleware()) 



app.get('/', (req, res) => {
    res.send('Hello, world!');
});


app.use('/api/ai', AIRoutes)
app.use('/api/user',userRouter)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
