module.exports = {
  ...require('./get-svg-file-paths'),
  ...require('./remove-ignored-attributes'),
  ...require('./normalize-file-path'),
  ...require('./add-svg-icon-id-attribute'),
  ...require('./serialize-svg-to-string'),
  ...require('./create-svg-sprite-file'),
  ...require('./get-optimized-svg'),
  ...require('./add-svg-icon-size-attributes'),
  ...require('./add-svg-to-sprite'),
  ...require('./convert-relative-path-to-id'),
  ...require('./get-svgo-config'),
  ...require('./generate-sprite'),
};
