const fs = require('fs');
const path = require('path');

/**
 * @param {string} filename - Nama file
 * @param {string} htmlContent - Konten HTML
 * @returns {Promise<string>} - Path file yang disimpan
 */
async function saveHtml(filename, htmlContent) {
    try {
        const outputDir = path.join(__dirname, '../../output');

        // Buat folder output jika tidak ada
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, {
                recursive: true
            });
        }

        const filePath = path.join(outputDir, filename);

        // Simpan file
        fs.writeFileSync(filePath, htmlContent, 'utf-8');

        return filePath;
    } catch (error) {
        throw new Error(`Gagal menyimpan HTML: ${error.message}`);
    }
}

/**
 * Dapatkan list file di folder output
 * @returns {Promise<Array>} - Array nama file
 */
async function getOutputFiles() {
    try {
        const outputDir = path.join(__dirname, '../../output');

        if (!fs.existsSync(outputDir)) {
            return [];
        }

        const files = fs.readdirSync(outputDir);
        return files.filter(file => file.endsWith('.html'));
    } catch (error) {
        throw new Error(`Gagal membaca folder output: ${error.message}`);
    }
}

module.exports = {
    saveHtml,
    getOutputFiles
};