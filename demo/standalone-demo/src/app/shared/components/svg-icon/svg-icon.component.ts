import { ChangeDetectionStrategy, Component, effect, ElementRef, inject, input } from '@angular/core';
import { filter, firstValueFrom } from 'rxjs';
import { SvgService } from '../../services';

@Component({
  selector: 'svg-icon',
  template: '',
  styleUrls: ['./svg-icon.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class SvgIconComponent {
  readonly src = input<string>();

  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly svgService = inject(SvgService);

  constructor() {
    effect(() => this.renderSvg(this.src()));
  }

  private async renderSvg(src: string): Promise<void> {
    const waitForInitialization$ = this.svgService.isInitialized$.pipe(filter(Boolean));

    await firstValueFrom(waitForInitialization$);

    this.loadSvg(src);
  }

  private loadSvg(src: string): void {
    const svgElement = this.svgService.getSvg(src);

    this.elementRef.nativeElement.innerHTML = null;
    this.elementRef.nativeElement.appendChild(svgElement);
  }
}
