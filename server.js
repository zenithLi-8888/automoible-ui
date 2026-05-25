const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'submissions.json');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Initialize submissions file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

// API endpoint to handle form submissions
app.post('/api/register', (e, res) => {
    const { name, email, company, info } = e.body;

    if (!name || !email || !company) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
        const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
        const newSubmission = {
            id: Date.now(),
            name,
            email,
            company,
            info,
            timestamp: new Date().toISOString()
        };
        data.push(newSubmission);
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        
        console.log('New submission received:', newSubmission);
        res.status(201).json({ message: 'Submission successful', id: newSubmission.id });
    } catch (error) {
        console.error('Error saving submission:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Submissions will be saved to ${DATA_FILE}`);
});
