# Project Structure

This document explains the folder and file structure of **Ngx-Sprite**, so you can quickly understand where everything is and how it works.

```
ngx-sprite/
├─ docs/
│   ├─ ...                  # Documentation files
├─ demo/
│   ├─ module-demo/         # Angular app demonstrating the modular approach
│   │   ├─ Uses the scripts and schematics from ./ngx-sprite
│   ├─ standalone-demo/     # Angular app demonstrating the standalone approach
│       ├─ Uses the scripts and schematics from ./ngx-sprite
│
├─ ngx-sprite/
│   ├─ angular-schematics/  # Angular schematics, components, and services
│   │   ├─ module-approach/
│   │   │   ├─ components/
│   │   │   │   ├─ svg-icon/      # Component to render SVG icons from the sprite
│   │   │   ├─ services/
│   │   │   │   ├─ sprite-loader/ # Service for loading the generated SVG sprite
│   │   │   │   ├─ svg/           # Service for extracting and manipulating icons from the loaded sprite
│   │   │   ├─ shared.module.ts   # Module registering components and services
│   │   │
│   │   ├─ standalone-approach/
│   │       ├─ components/
│   │       │   ├─ svg-icon/      # Same as above, for standalone setup
│   │       ├─ services/
│   │           ├─ sprite-loader/ # Same as above
│   │           ├─ svg/           # Same as above
│   │
│   ├─ scripts/
│   │   ├─ svg-sprite/           # Script generating the SVG sprite
│   │   │   ├─ constants/        # Any constants used in sprite generation
│   │   │   ├─ utils/            # Utility functions for sprite generation
│   │   │   ├─ generate-svg-sprite.js # Main script to generate the SVG sprite
│   ├─ .gitignore
│   ├─ package.json               # Dependencies and scripts for running Ngx-Sprite in your project
│   ├─ package-lock.json
├─ LICENSE                        # License file
```

---

## Key Points

- **Module Approach** works with Angular v8+
- **Standalone Approach** works with Angular v16+
- **Scripts** handle sprite generation and automatic updates when icons change
- **Components and Services** provide easy access to SVG icons in your Angular templates
- **Demo apps** show working examples for both approaches

This structure allows you to easily copy the needed folders into your own Angular project, or run the demo apps to understand usage before integration.
