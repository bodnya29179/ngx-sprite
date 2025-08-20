const { SVG_ATTRIBUTES } = require('./svg-attributes');

const IGNORED_ATTRIBUTES = new Set([
  SVG_ATTRIBUTES.id,
  SVG_ATTRIBUTES.style,
  SVG_ATTRIBUTES.class,
  SVG_ATTRIBUTES.fill,
  SVG_ATTRIBUTES.fillOpacity,
  SVG_ATTRIBUTES.stroke,
  SVG_ATTRIBUTES.strokeOpacity,
  SVG_ATTRIBUTES.strokeWidth,
]);

module.exports = {
  IGNORED_ATTRIBUTES,
};
