const {
  SPACE_REGEX,
  FILENAME_SPACE_REPLACEMENT,
  FOLDER_PATH_REPLACEMENT,
  PATH_SEPARATOR,
} = require('../constants');

/**
 * Converts a relative file path into a valid SVG icon ID by replacing spaces
 * and path separators with predefined replacement strings.
 *
 * Replaces:
 *  - file name spaces → `_`
 *  - file path nesting slashes → `--`
 *
 * @param {string} relativePath - The relative file path to convert.
 * @returns {string}
 */
function convertRelativePathToId(relativePath) {
  return relativePath
    .replace(SPACE_REGEX, FILENAME_SPACE_REPLACEMENT)
    .replaceAll(PATH_SEPARATOR, FOLDER_PATH_REPLACEMENT);
}

module.exports = {
  convertRelativePathToId,
};
