require('dotenv').config();
const express = require('express');
const cors = require('cors');
const airoutes = require('./routes/ai.routes.js');

const app = express();
const PORT = 3000;
app.use(express.json());
app.use(cors());
app.use('/api', airoutes);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})