
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Women Entrepreneur Platform Backend Running!');
});

const entrepreneurRoutes = require('./routes/entrepreneurRoutes');
app.use('/api/entrepreneurs', entrepreneurRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
