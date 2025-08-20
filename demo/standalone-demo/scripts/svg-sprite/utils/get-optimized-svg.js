const fs = require('fs');
const svgo = require('svgo');
const { getSvgoConfig } = require('./get-svgo-config');
const xpath = require('xpath');
const { DOMParser } = require('xmldom');
const { XML_NAMESPACE } = require('../constants');

const select = xpath.useNamespaces({ svg: XML_NAMESPACE });

/**
 * Optimizes an SVG file and returns the parsed <svg> element.
 *
 * @param {string} filePath
 * @returns {Element}
 */
function getOptimizedSvg(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const optimized = svgo.optimize(raw, getSvgoConfig(filePath));
  const doc = new DOMParser().parseFromString(optimized.data, 'image/svg+xml');
  const svgEl = select('//svg:svg', doc)[0];

  return svgEl;
}

module.exports = {
  getOptimizedSvg,
};
