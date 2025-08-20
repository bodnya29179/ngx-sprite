# Troubleshooting

This section helps you resolve common issues when using **ngx-sprite**.

---

## 1. Sprite not rendering

**Symptoms:** `<svg-icon>` shows nothing on the page.

**Possible causes & solutions:**

* The sprite file wasn't generated before app startup.
  **Fix:** Ensure you run the `generate-sprite` command or use `npm start` / `npm run build` as recommended.

* Incorrect `src` path for the icon.
  **Fix:** Check the path relative to your icons' folder:
  * Root icons: `[src]="my-icon-name"`
  * Nested icons: `[src]="folder/subfolder/my-icon-name"`

* Network request failed for the sprite file.
  **Fix:** Confirm that your server serves the generated sprite at the path specified.

---

## 2. Duplicate icons detected

**Symptoms:** Alerts about duplicate icons appear.

**Example:** ⚠️ Duplicate SVG content detected: "folder/left.svg" is a duplicate of "folder/left-white.svg".

**Explanation:** Icons with the same structure but different colors, IDs, or styles are considered duplicates.

**Fix / Recommendations:**

* Use `currentColor` in your SVGs to make them reusable.
* Optionally enable detection by flags:

  ```
  --detect-icon-duplicates
  ```

---

## 3. Invalid SVG files

**Symptoms:** Alerts about invalid SVGs.

**Example:** ⚠️ Skipping folder/left.svg, no \<svg> found!

**Fix:**

* Check the files in your icons folder for malformed SVGs.
* Optionally enable detection with:

  ```
  --detect-invalid-icons
  ```

---

## 4. Sprite not updating after adding new icons

**Symptoms:** Newly added icons do not appear.

**Fix:**

* Make sure you are running the script in watch mode:

  ```
  npm run watch-sprite
  ```
* Or regenerate manually:

  ```
  npm run generate-sprite
  ```

---

## 5. Build order issues

**Symptoms:** App builds before the sprite is generated.

**Fix:** `npm-run-all` in `start` and `build` scripts ensures the sprite is generated before the app starts or builds.

---

## 6. General tips

* Always keep your icons folder organized.
* Use lowercase SVG file names with dashes.
* Avoid deeply nested folders if not necessary.
* Use descriptive names for icons to make referencing easier.
