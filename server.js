require('dotenv').config();
const express = require('express');
const urlRoutes = require('./routes/url');

const app = express();
app.use(express.json());
app.use('/', urlRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));



//https://323405077310.signin.aws.amazon.com/console
//dynamodb-user
//Abhishek@12897