const path = require('path');
const { normalizeFilePath } = require('./normalize-file-path');
const { convertRelativePathToId } = require('./convert-relative-path-to-id');
const { SVG_ATTRIBUTES, SVG_EXTENSION_REGEX } = require('../constants');

/**
 * Generates and sets the `id` attribute for an <svg> element based on its file path.
 *
 * @param {string} iconsPath
 * @param {string} filePath
 * @param {Element} svgEl
 * @return {void}
 */
function addSvgIconIdAttribute(iconsPath, filePath, svgEl) {
  const relativePath = path
    .relative(iconsPath, filePath)
    .replace(SVG_EXTENSION_REGEX, '');

  const normalizedRelativePath = normalizeFilePath(relativePath);

  const relativeId = convertRelativePathToId(normalizedRelativePath);

  svgEl.removeAttribute(SVG_ATTRIBUTES.id);
  svgEl.setAttribute(SVG_ATTRIBUTES.id, relativeId);
}

module.exports = {
  addSvgIconIdAttribute,
};
