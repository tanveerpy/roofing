const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const inputPath = args[0];
const outputFilename = args[1];

if (!inputPath || !outputFilename) {
    console.error("Usage: node optimize-image.js <input_path> <output_filename>");
    process.exit(1);
}

const destDir = path.join(__dirname, '../public/images/blog');
if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

const outputPath = path.join(destDir, outputFilename);

// Optimize: Resize to 1200px width (standard blog/social), convert to WebP, Quality 80
sharp(inputPath)
    .resize(1200, 630, { // 1.91:1 ratio
        fit: 'cover',
        position: 'center'
    })
    .webp({ quality: 80, effort: 6 }) // Effort 6 = slower but better compression
    .toFile(outputPath)
    .then(info => {
        console.log(`Image saved to ${outputPath}`);
        console.log(`Size: ${(info.size / 1024).toFixed(2)} KB`);
        if (info.size > 200 * 1024) {
            console.warn("WARNING: Image is over 200KB!");
        }
    })
    .catch(err => {
        console.error("Error processing image:", err);
        process.exit(1);
    });
