import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'Hello from TypeScript and Express!' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
