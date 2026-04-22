const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors());            // ✅ IMPORTANT (fix fetch error)
app.use(express.json());

app.use('/api/todos', require('./routes/todoRoutes'));

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});