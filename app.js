const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to handle JSON payloads
app.use(express.json());

// Route for Homepage
app.get('/', (req, res) => {
    res.send('<h1>Welcome to my Node.js App!</h1>');
});

// Simple API endpoint
app.get('/api/status', (req, res) => {
    res.json({ status: 'Success', message: 'Server is running smoothly.' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});