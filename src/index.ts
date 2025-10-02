import express, { type Request, type Response } from 'express';
import router from './routes/routes.js';
import { connectDB } from './db/mongo.js';
import morgan from 'morgan';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

// Middleware to log request body and response
app.use((req, res, next) => {
  console.log(`Request for ${req.method} ${req.originalUrl}`);
  console.log('Request body:', req.body);

  const oldJson = res.json;
  res.json = function (data) {
    console.log(`Response for ${req.method} ${req.originalUrl}:`, data);
    return oldJson.call(this, data);
  };

  next();
});

app.use('/api', router);

connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
