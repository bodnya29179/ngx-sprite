# Commands

This file lists all the available **npm scripts** for working with **ngx-sprite**.

---

## 1. Start the development environment

```
npm start
```

**What it does:**

* Generates the SVG sprite (`generate-sprite`)
* Runs your Angular app (`serve`)
* Watches the icons folder for changes (`watch-sprite`)

This ensures that any changes in your icons are automatically reflected in the app without restarting.

---

## 2. Serve the app

```
npm run serve
```

**What it does:**

* Generates the SVG sprite once before starting your app.
* Runs your app using your `<your-app-running-command>`.

---

## 3. Build the app

```
npm run build
```

**What it does:**

* Generates the SVG sprite once before building.
* Builds your Angular app using `<your-app-build-command>`.

---

## 4. Generate the sprite manually

```
npm run generate-sprite
```

**Options:**

* `--icons-path=<path>` – path to your folder with SVG icons.
* `--sprite-path=<path>` – path where the generated sprite should be saved.
* `--detect-invalid-icons` – when provided, enables alerts for invalid SVGs.
* `--detect-icon-duplicates` – when provided, enables alerts for duplicate icons.

This command is useful if you want to regenerate the sprite without restarting the app.

---

## 5. Watch icons folder

```
npm run watch-sprite
```

**What it does:**

* Listens to your icons folder for changes (add, remove, edit).
* Automatically regenerates the sprite whenever something changes.
* Works in parallel with your app if using `npm start`.
