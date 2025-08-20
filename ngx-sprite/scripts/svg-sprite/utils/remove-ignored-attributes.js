const { IGNORED_ATTRIBUTES } = require('../constants');

/**
 * Recursively removes non-geometric attributes from SVG elements.
 *
 * @param {Element} svgEl
 * @returns {void}
 */
function removeIgnoredAttributes(svgEl) {
  for (const attr of Array.from(svgEl.attributes || [])) {
    if (IGNORED_ATTRIBUTES.has(attr.name)) {
      svgEl.removeAttribute(attr.name);
    }
  }

  for (const child of Array.from(svgEl.childNodes || [])) {
    const isElementNode = child.nodeType === 1;

    if (isElementNode) {
      removeIgnoredAttributes(child);
    }
  }
}

module.exports = {
  removeIgnoredAttributes,
};
