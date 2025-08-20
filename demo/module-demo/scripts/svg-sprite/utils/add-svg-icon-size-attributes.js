const { SVG_ATTRIBUTES, SPACE_REGEX } = require('../constants');

/**
 * Adds `width`, `height`, `viewbox` attributes to the <svg> if missing.
 *
 * @param {Element} svgEl
 * @return {void}
 */
function addSvgIconSizeAttributes(svgEl) {
  const hasWidthAttribute = svgEl.hasAttribute(SVG_ATTRIBUTES.width);
  const hasHeightAttribute = svgEl.hasAttribute(SVG_ATTRIBUTES.height);
  const hasViewBoxAttribute = svgEl.hasAttribute(SVG_ATTRIBUTES.viewBox);

  switch (true) {
    /* Icon has all needed attributes */
    case (hasWidthAttribute && hasHeightAttribute && hasViewBoxAttribute): {
      break;
    }
    /* Add viewbox attribute based on width and height attributes */
    case (hasWidthAttribute && hasHeightAttribute && !hasViewBoxAttribute): {
      const width = svgEl.getAttribute(SVG_ATTRIBUTES.width);
      const height = svgEl.getAttribute(SVG_ATTRIBUTES.height);

      if (!isNaN(width) && !isNaN(height)) {
        svgEl.setAttribute(SVG_ATTRIBUTES.viewBox, `0 0 ${ width } ${ height }`);
      }

      break;
    }
    /* Add width and height attributes based on viewbox attribute */
    case (hasViewBoxAttribute && (!hasWidthAttribute || !hasHeightAttribute)): {
      const viewBox = svgEl.getAttribute(SVG_ATTRIBUTES.viewBox);
      const [, , viewboxWidth, viewboxHeight] = viewBox.trim().split(SPACE_REGEX).map(Number);
      const hasViewboxWidth = !isNaN(viewboxWidth);
      const hasViewboxHeight = !isNaN(viewboxHeight);

      if (!hasWidthAttribute && hasViewboxWidth) {
        svgEl.setAttribute(SVG_ATTRIBUTES.width, viewboxWidth);
      }

      if (!hasHeightAttribute && hasViewboxHeight) {
        svgEl.setAttribute(SVG_ATTRIBUTES.height, viewboxHeight);
      }

      break;
    }
  }
}

module.exports = {
  addSvgIconSizeAttributes,
};
