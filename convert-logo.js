const fs = require('fs');
const path = require('path');

// Update this with your logo filename
const logoPath = process.argv[2] || './frontend/src/assets/logo.png';

if (!fs.existsSync(logoPath)) {
  console.error(`File not found: ${logoPath}`);
  console.log('\nUsage: node convert-logo.js <path-to-logo-file>');
  console.log('Example: node convert-logo.js ./frontend/src/assets/prolino-logo.png');
  process.exit(1);
}

const fileBuffer = fs.readFileSync(logoPath);
const base64String = fileBuffer.toString('base64');
const ext = path.extname(logoPath).toLowerCase().replace('.', '');
const mimeType = ext === 'png' ? 'image/png' : ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/svg+xml';

const dataUri = `data:${mimeType};base64,${base64String}`;

// Write to logo.js
const logoJsContent = `const LOGO_B64 = "${dataUri}";\n\nexport { LOGO_B64 };\n`;

fs.writeFileSync('./frontend/src/assets/logo.js', logoJsContent);

console.log('✓ Logo converted successfully!');
console.log('✓ Updated: frontend/src/assets/logo.js');
console.log(`\nData URI length: ${dataUri.length} characters`);
