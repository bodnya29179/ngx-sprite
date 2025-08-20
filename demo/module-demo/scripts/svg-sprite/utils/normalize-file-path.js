const path = require('path');
const { PATH_SEPARATOR } = require('../constants');

/**
 * Normalizes file path separators to use target platform separator.
 *
 * @param {string} filePath
 * @returns {string}
 */
function normalizeFilePath(filePath) {
  return filePath.split(path.sep).join(PATH_SEPARATOR);
}

module.exports = {
  normalizeFilePath,
};
