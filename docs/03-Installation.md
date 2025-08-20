# Installation

This guide will help you install **Ngx-Sprite** in your Angular project.  
Ngx-Sprite works with Angular v8+ and supports both **Standalone** (Angular v16+) and **Module-based** setups.

---

## 1. Copy files

Copy the following into your Angular project:

```
ngx-sprite/
├─ angular-schematics/<your chosen approach>
├─ scripts/
```

- `angular-schematics/` – contains schematics and Angular components/services
- `scripts/` – contains the sprite generator script

---

## 2. Install required peer dependencies

Ngx-Sprite uses a few helper packages for sprite generation. Install them in your Angular project:

```bash
npm install uuid
npm install --save-dev npm-run-all onchange svgo xmldom xpath
```

These dependencies are used for:

* Running sprite generation scripts (npm-run-all/xmldom/xpath)
* Watching your icons folder for changes (onchange)
* Optimizing SVG files (svgo)

---

## 3. Add scripts to your project

Copy the following **scripts** from `ngx-sprite/package.json` into your Angular project's `package.json`:

```json
{
   "scripts": {
      "start": "npm-run-all --parallel serve watch-sprite",
      "serve": "npm run generate-sprite && <your-app-running-command>",
      "build": "npm run generate-sprite && <your-app-build-command>",
      "generate-sprite": "node scripts/generate-svg-sprite.js --icons-path=<your-icons-path> --sprite-path=<your-svg-sprite-path>",
      "watch-sprite": "onchange \"<your-icons-path>/**/*.svg\" --initial --kill -- npm run generate-sprite"
   }
}
```

**Notes:**

* Replace `<your-app-running-command>` with your Angular dev server command (e.g., `ng serve`)
* Replace `<your-app-build-command>` with your Angular build command (e.g., `ng build`)
* Replace `<your-icons-path>` with the folder's absolute path containing your SVG icons (e.g., `src/assets/icons`, where `icons` is a folder that contains SVG files inside)
* Replace `<your-svg-sprite-path>` with the output path for the generated sprite file (e.g., `src/assets/sprite/svg-sprite.svg`, where `svg-sprite.svg` is your name of the SVG sprite file)

---

## 4. Update .gitignore

Since the sprite file is auto-generated, you should ignore it in Git:

```gitignore
# Auto-generated sprites folder
<your-svg-sprite-path>
```

Adjust the path to match your configured `--sprite-path`.

---

## 5. Verify the installation

1. Make sure your icons folder exists and contains `.svg` files.
2. Run:

   ```bash
   npm run generate-sprite
   ```

You should see a new sprite file created at your `<your-svg-sprite-path>` location.

3. Start your dev server:

   ```bash
   npm start
   ```

Now your Angular app will automatically regenerate the sprite whenever an icon is added, removed, or updated.
