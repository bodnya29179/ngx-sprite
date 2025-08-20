# Demo Projects

To help you quickly see **ngx-sprite** in action, this repository contains two demo projects: one using the **modular
approach** and one using the **standalone approach**.

---

## 1. Modular Approach Demo

**Location:** `demo/module-demo/`

This Angular app demonstrates the usage of **ngx-sprite** with a traditional module-based approach.

**Key points:**

- Imports `SharedModule.forRoot()` once in your root module.
- Uses the `<svg-icon>` component to render SVG icons from the generated sprite.
- Illustrates how services (`SpriteLoaderService` and `SvgService`) are used internally.
- Suitable for Angular versions 8+.

---

## 2. Standalone Approach Demo

**Location:** `demo/standalone-demo/`

This Angular app demonstrates the usage of **ngx-sprite** with Angular's standalone components approach (Angular 16+).

**Key points:**

- Simply import the `SvgIconComponent` wherever you need it.
- Does not require wrapping modules or forRoot() calls.
- Dynamic `src` input allows switching icons at runtime.
- Optimized for modern Angular standalone patterns.

---

## Running the Demos

1. Clone the repository.
2. Navigate to the demo folder you want to try:

   ```bash
   cd demo/module-demo
   # or
   cd demo/standalone-demo
   ```

3. Install modules:

   ```bash
   npm install
   ```

4. Run the app:

   ```bash
   npm start
   ```
   
5. Preview:

   ![alt text](./images/demo.jpg)
