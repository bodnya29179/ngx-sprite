import { Component } from '@angular/core';
import { SvgIconComponent } from './shared/components';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [SvgIconComponent],
})
export class AppComponent {}
