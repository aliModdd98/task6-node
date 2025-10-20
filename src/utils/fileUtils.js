const fs = require('fs');
const path = require('path');

function exportToJson(data, filename = 'products.json') {
    const filePath = path.join(__dirname, '../../', filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return filePath;
}

module.exports = { exportToJson };
