const axios = require('axios');
const {
    JSDOM
} = require('jsdom');

/**
 * Crawl website dan return HTML content
 * @param {string} url - URL website yang akan di-crawl
 * @returns {Promise<string>} - HTML content
 */
async function crawlWebsite(url) {
    try {
        // Validasi URL
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }

        // Fetch website
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            },
            timeout: 10000
        });

        return response.data;
    } catch (error) {
        throw new Error(`Gagal crawl website: ${error.message}`);
    }
}

/**
 * Generate nama file dari URL
 * @param {string} url - URL website
 * @returns {string} - Nama file
 */
function generateFilename(url) {
    // Hapus protocol || Hapus trailing slash || Ganti karakter tidak valid || Tambah timestamp untuk unique filename
    let filename = url.replace(/^https?:\/\//, '');
    filename = filename.replace(/\/$/, '');
    filename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
    const timestamp = Date.now();
    return `${filename}_${timestamp}.html`;
}

module.exports = {
    crawlWebsite,
    generateFilename
};