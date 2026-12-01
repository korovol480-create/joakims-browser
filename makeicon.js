const sharp = require('sharp');
sharp('icon.svg', { density: 300 }).resize(512, 512).png().toFile('icon.png');
