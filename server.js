const express = require('express');
const cors = require('cors');
const os = require('os');

const app = express();

// Enable CORS so frontend can fetch
app.use(cors());
app.use(express.json());

let latestLocalIp = null; // store the last received IP

// Function to get local system IP (non-internal IPv4)
function getLocalIp() {
    const nets = os.networkInterfaces();
    let localIp = '127.0.0.1'; // fallback

    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            // pick first non-internal IPv4 address
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }
    return localIp;
}

// POST endpoint to receive IP from agent
app.post('/', (req, res) => {
    const ip = req.body.localIp;
    if (ip) {
        latestLocalIp = ip;
        console.log('Received IP from agent:', ip);
        res.sendStatus(200);
    } else {
        res.status(400).send({ error: 'Missing localIp in request body' });
    }
});

// GET endpoint for frontend to fetch the latest IP
app.get('/local-ip', (req, res) => {
    if (latestLocalIp) {
        res.json({ localIp: latestLocalIp });
        console.log('Sent latest IP to frontend:', latestLocalIp);
    } else {
        res.status(404).send({ error: 'No IP received yet' });
    }
});

// Start server
const host = getLocalIp();
const port = 5174;

app.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}`);
});
