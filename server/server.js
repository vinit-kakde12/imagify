import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import userRouter from './routes/userRoutes.js';

import connectDB from './config/mongodb.js';
import imageRouter from './routes/imageRoutes.js';

const PORT = process.env.PORT || 4000;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

await connectDB();
app.use('/api/user', userRouter)
app.use('/api/image', imageRouter)

app.get('/', (req, res) => {
  res.send('Hello, My World!');
});

app.listen(PORT, (()=>{
    console.log(`Server is running on port http://localhost:${PORT}`);
}))

//http://localhost:4000/api/user/register
//http://localhost:4000/api/user/login