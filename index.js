const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// The API route
app.post('/message', (req, res) => {
    const message = req.body.message;

    if (message) {
        console.log(`>>> Message Received: ${message}`);
        res.status(200).send({ status: 'Success', received: message });
    } else {
        res.status(400).send({ error: 'No message found in request body' });
    }
});

app.listen(PORT, () => {
    console.log(`Mesh Node Server running at http://localhost:${PORT}`);
});