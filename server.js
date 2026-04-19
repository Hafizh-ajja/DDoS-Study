const express = require('express');
const app = express();

let totalRequests = 0;

app.use((req, res, next) => {
    totalRequests++;
    console.log(`Request ke ${req.url} Total: ${totalRequests}`);
    next();
});

app.get('/', (req, res) => {
    res.send('Server normal!');
});

// end point target ddos
app.get('/heavy', (req, res) => {
    let total = 0;
    for (let i = 0; i < 1e9; i++) {
        total = total + i;
    }
    res.send("heavy request selesai!");
});

app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});