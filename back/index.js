const express = require('express');
const connectDB = require('./config/connectdb');

connectDB();

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Backend Node.js fonctionne !');
});

app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});