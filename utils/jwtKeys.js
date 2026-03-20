const fs = require('fs');
const path = require('path');

const KEY_DIR = path.join(__dirname, '..', 'keys');

const PRIVATE_KEY = fs.readFileSync(path.join(KEY_DIR, 'jwtRS256.key'), 'utf8');
const PUBLIC_KEY = fs.readFileSync(path.join(KEY_DIR, 'jwtRS256.key.pub'), 'utf8');

module.exports = {
    PRIVATE_KEY,
    PUBLIC_KEY
};
