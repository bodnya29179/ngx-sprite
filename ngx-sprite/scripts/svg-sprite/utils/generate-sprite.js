const path = require('path');
const { DOMParser } = require('xmldom');
const { SVG_SPRITE, SVG_FILE_FORMAT } = require('../constants');
const { getSvgFilePaths } = require('./get-svg-file-paths');
const { getOptimizedSvg } = require('./get-optimized-svg');
const { removeIgnoredAttributes } = require('./remove-ignored-attributes');
const { addSvgIconIdAttribute } = require('./add-svg-icon-id-attribute');
const { addSvgIconSizeAttributes } = require('./add-svg-icon-size-attributes');
const { addSvgToSprite } = require('./add-svg-to-sprite');
const { serializeSvgToString } = require('./serialize-svg-to-string');
const { createSvgSpriteFile } = require('./create-svg-sprite-file');

async function generateSprite(config) {
  const filePaths = getSvgFilePaths(config.iconsPath);
  const spriteDoc = new DOMParser().parseFromString(SVG_SPRITE, 'image/svg+xml');
  const svgCache = new Map();

  for (const filePath of filePaths) {
    const isSvgFile = filePath.endsWith(SVG_FILE_FORMAT);

    if (!isSvgFile) {
      continue;
    }

    const svgEl = getOptimizedSvg(filePath);

    if (!svgEl) {
      if (config.detectInvalidIcons) {
        console.log(`⚠️ Skipping ${ filePath }, no <svg> found!`);
      }

      continue;
    }

    if (config.detectIconDuplicates) {
      const svgElClone = svgEl.cloneNode(true);
      removeIgnoredAttributes(svgElClone);
      const svgContent = serializeSvgToString(svgElClone);

      if (svgCache.has(svgContent)) {
        console.log(`⚠️ Duplicate SVG content detected: "${ filePath }" is a duplicate of "${ svgCache.get(svgContent) }"!`);
      }

      svgCache.set(svgContent, filePath);
    }

    addSvgIconIdAttribute(path.resolve(config.iconsPath), filePath, svgEl);
    addSvgIconSizeAttributes(svgEl);
    addSvgToSprite(spriteDoc, svgEl);
  }

  createSvgSpriteFile(spriteDoc, config.spritePath);
}

module.exports = {
  generateSprite,
};
