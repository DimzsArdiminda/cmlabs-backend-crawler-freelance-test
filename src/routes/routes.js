const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();

const {
    crawlWebsite,
    generateFilename
} = require('../crawler/crawler');
const {
    saveHtml,
    getOutputFiles
} = require('../services/save-html');

router.post('/crawl', async (req, res) => {
    try {
        const {
            url
        } = req.body;

        if (!url) {
            return res.status(400).json({
                success: false,
                message: 'URL diperlukan'
            });
        }

        const htmlContent = await crawlWebsite(url);

        const filename = generateFilename(url);

        await saveHtml(filename, htmlContent);

        res.json({
            success: true,
            message: 'Website berhasil di-crawl dan disimpan',
            filename: filename,
            url: url
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

router.get('/files', async (req, res) => {
    try {
        const files = await getOutputFiles();

        res.json({
            success: true,
            files: files,
            count: files.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

router.get('/download/:filename', (req, res) => {
    try {
        const {
            filename
        } = req.params;
        const filePath = path.join(__dirname, '../../output', filename);

        // Validasi filename (prevent directory traversal)
        if (!filename.endsWith('.html') || filename.includes('..') || filename.includes('/')) {
            return res.status(400).json({
                success: false,
                message: 'Filename tidak valid'
            });
        }

        // Periksa apakah file ada
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                message: 'File tidak ditemukan'
            });
        }

        // Download file
        res.download(filePath);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;