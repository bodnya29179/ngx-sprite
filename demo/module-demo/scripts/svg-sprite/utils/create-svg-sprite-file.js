const fs = require('fs');
const path = require('path');
const { serializeSvgToString } = require('./serialize-svg-to-string');

/**
 * Saves the generated SVG sprite to the output path.
 *
 * @param {Document} spriteDoc
 * @param {string} filePath
 * @return {void}
 */
function createSvgSpriteFile(spriteDoc, filePath) {
  const sprite = serializeSvgToString(spriteDoc);

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, sprite);
}

module.exports = {
  createSvgSpriteFile,
};
