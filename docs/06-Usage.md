# Usage

This guide focuses on using the **`<svg-icon>`** component in your Angular project.

---

## 1. Modular Approach

Import the **`SharedModule`** **once** using `forRoot()` (Singleton) in your root module:

```ts
@NgModule({
  imports: [
    SharedModule.forRoot(),
    ...
  ],
})
export class AppModule {}
```

Now you can use `<svg-icon>` anywhere in your templates:

```html
<svg-icon [src]="'my-icon-name'"></svg-icon>
<svg-icon [src]="'folder/subfolder/my-icon-name'"></svg-icon>
```

---

## 2. Standalone Approach

Use `<svg-icon>` in templates exactly the same way:

```html
<svg-icon [src]="'my-icon-name'"></svg-icon>
<svg-icon [src]="'folder/subfolder/my-icon-name'"></svg-icon>
```

Simply import the **`SvgIconComponent`** in your standalone component:

```ts
@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [SvgIconComponent],
  template: `
    <svg-icon [src]="'my-icon-name'"></svg-icon>
    <svg-icon [src]="'folder/subfolder/my-icon-name'"></svg-icon>
  `,
})
export class DemoComponent {}
```

> ⚠️ Note: Use `/` to reference subfolders, and only the icon filename without `.svg` extension.
