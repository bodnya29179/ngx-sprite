const fs = require('fs');
const path = require('path');
const { PATH_SEPARATOR, SVG_FILE_FORMAT } = require('../constants');

/**
 * Recursively retrieves all SVG file paths from a given directory.
 *
 * @param {string} dirPath - The path to the directory to scan.
 * @param {string[]} [collectedFiles] - An optional array to accumulate file paths.
 * @returns {string[]} The array of collected SVG file paths.
 */
function getSvgFilePaths(dirPath, collectedFiles = []) {
  if (!fs.existsSync(dirPath)) {
    throw new Error(`Directory does not exist: ${ dirPath }`);
  }

  if (!fs.statSync(dirPath).isDirectory()) {
    throw new Error(`Path is not a directory: ${ dirPath }`);
  }

  const files = fs.readdirSync(dirPath);

  let result = collectedFiles;

  files.forEach((file) => {
    const isDirectory = fs.statSync(`${ dirPath }/${ file }`).isDirectory();

    if (isDirectory) {
      result = getSvgFilePaths(`${ dirPath }/${ file }`, result);
    } else if (path.extname(file) === SVG_FILE_FORMAT) {
      result.push(path.join(dirPath, PATH_SEPARATOR, file));
    }
  });

  return result;
}

module.exports = {
  getSvgFilePaths,
};
