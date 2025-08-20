const { XMLSerializer } = require('xmldom');

/**
 * Convert an SVG file to string.
 *
 * @param {Document} svgEl
 * @returns {string}
 */
function serializeSvgToString(svgEl) {
  return (new XMLSerializer()).serializeToString(svgEl);
}

module.exports = {
  serializeSvgToString,
};
