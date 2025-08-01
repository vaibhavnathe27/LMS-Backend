const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const app = express();
app.use(cors());

app.use(express.json());

// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error(err));

// Connect MongoDB
mongoose.connect("mongodb://localhost:27017/LMS", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console. log("Connected to MongoDB"))
.catch((err) => console.log("MongoDB connection error:", err));

app.use('/api/courses', require('./routes/courses'));
app.use('/api/enrollments', require('./routes/enrollments'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
