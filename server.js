require('dotenv').config();
const dns = require('node:dns');
const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/course_api';

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.send('Welcome to the Course Management API');
});

app.use('/api/courses', courseRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Page not found' });
});

const databaseConnect = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Successful Connection to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();
