/**
 * Returns an SVGO optimization config object.
 *
 * @param {string} filePath - The path to the SVG file being optimized.
 * @return {svgo.Config}
 */
function getSvgoConfig(filePath) {
  return {
    path: filePath,
    plugins: [
      /* SVGO >= v3 */
      { name: 'preset-default' },
      { name: 'removeViewBox', active: false },

      /* SVGO < v3 */
      // {
      //   name: 'preset-default',
      //   params: {
      //     overrides: {
      //       removeViewBox: false,
      //     },
      //   },
      // },
    ],
  };
}

module.exports = {
  getSvgoConfig,
};
