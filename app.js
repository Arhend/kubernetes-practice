const express = require('express');
const app = express();

// Simple in-memory counter for testing (will reset when app restarts)
let visits = 0;

app.get('/', (req, res) => {
    visits++;

    res.send(`
        <h1>Hello Kubernetes!</h1>
        <p>This page has been visited ${visits} times</p>
        <p>Hostname: ${require('os').hostname()}</p>
        <p>Note: Using in-memory counter for testing</p>
    `);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});