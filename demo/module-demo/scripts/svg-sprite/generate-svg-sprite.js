const process = require('process');
const { generateSprite } = require('./utils');

const arguments = process.argv;
const iconsPath = arguments.find((str) => str.startsWith('--icons-path')).split('=')[1];
const spritePath = arguments.find((str) => str.startsWith('--sprite-path')).split('=')[1];
const detectInvalidIcons = !!arguments.find((str) => str.startsWith('--detect-invalid-icons'));
const detectIconDuplicates = !!arguments.find((str) => str.startsWith('--detect-icon-duplicates'));

(async () => {
  try {
    await generateSprite({
      iconsPath,
      detectInvalidIcons,
      detectIconDuplicates,
      spritePath,
    });

    console.log('✅ SVG sprite is generated!');
  } catch (err) {
    console.log('⚠️ Error generating SVG sprite:', err);
    process.exit(1);
  }
})();

















