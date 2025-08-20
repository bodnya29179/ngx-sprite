# How Ngx-Sprite Works

This section explains the internal approach of Ngx-Sprite. This is optional reading for those interested in understanding the mechanics behind the solution.

### 1. Collecting SVG Files

Ngx-Sprite first collects all SVG files from the folder path you provide.

* SVG files can be nested inside multiple subfolders — nested folders are fully supported.
* To render an icon from the root folder, simply provide its name:

  ```html
  <svg-icon [src]="'my-icon-name'"></svg-icon>
  ```
* To render an icon from a subfolder, use `/` to separate the path:

  ```html
  <svg-icon [src]="'folder/subfolder/my-icon-name'"></svg-icon>
  ```

### 2. Optimizing and Generating the Sprite

* Each SVG file is optimized and added to the resulting SVG sprite.
* Non-SVG files in the folder will trigger a **warning alert**, but will **not stop** the script.

### 3. Duplicate Detection

* Duplicate icons (SVG files with identical structure but different colors, styles, or IDs) are also reported.
* Using `currentColor` in your SVGs is recommended to make colors reusable, as it allows the icon to inherit the parent element's color.
* Duplicate detection and invalid SVG detection can be toggled with the following flags:

  ```
  --detect-invalid-icons
  --detect-icon-duplicates
  ```

### 4. Single Sprite Loading

* The SVG sprite is loaded **only once**, so your network tab will show **just one request** to fetch the sprite file.

### 5. Handling ID Conflicts

* As we know, child elements inside an icon cannot have duplicate IDs in the DOM.
* For example, gradient-filled icons rendered multiple times would normally break because of duplicate IDs. Ngx-Sprite handles this automatically, ensuring that all icons render correctly without ID conflicts.

### 6. Dynamic Icon Component

* The `<svg-icon>` component accepts a **dynamic `src` value**, which updates the displayed icon whenever it changes.

### 7. Automatic Watching and Regeneration

* Ngx-Sprite uses `onchange` to monitor your SVG folder for any changes.
* No need to stop your application or restart the sprite generation manually — changes are detected and handled automatically.

### 8. Build Order Safety

* `npm-run-all` ensures that SVGs are **generated before your app starts or builds**.
* This prevents scenarios where your application builds faster than the sprite, which would otherwise result in missing icons.
