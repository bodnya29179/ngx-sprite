/**
 * Adds an <svg> element to the root sprite document.
 *
 * @param {Document} spriteDoc
 * @param {Element} svgEl
 * @return {void}
 */
function addSvgToSprite(spriteDoc, svgEl) {
  const imported = spriteDoc.importNode(svgEl, true);
  spriteDoc.documentElement.appendChild(imported);
}

module.exports = {
  addSvgToSprite,
};
