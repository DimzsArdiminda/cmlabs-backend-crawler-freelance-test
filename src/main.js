const express = require('express');
const cors = require('cors');
const path = require('path');
const routes = require('./routes/routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({
    limit: '50mb'
}));
app.use(express.urlencoded({
    extended: true,
    limit: '50mb'
}));

// Static folder untuk download
app.use(express.static(path.join(__dirname, '../output')));

// Routes
app.use('/api', routes);

// Test endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Website Crawler API',
        version: '1.0.0',
        endpoints: {
            crawl: {
                method: 'POST',
                url: '/api/crawl',
                body: {
                    url: 'https://example.com'
                }
            },
            listFiles: {
                method: 'GET',
                url: '/api/files'
            },
            download: {
                method: 'GET',
                url: '/api/download/:filename'
            }
        }
    });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Server error',
        error: err.message
    });
});

app.listen(PORT, () => {
    const url = PORT === 80 ? 'http://localhost' : `http://localhost:${PORT}`;
    console.log('\n Server berjalan di:', url);
    console.log('\n API Endpoints:');
    console.log(`  POST   ${url}/api/crawl`);
    console.log(`  GET    ${url}/api/files`);
    console.log(`  GET    ${url}/api/download/:filename\n`);
});

module.exports = app;