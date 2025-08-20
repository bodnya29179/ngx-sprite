import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { BehaviorSubject, filter, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SvgService } from '../../services';

@Component({
  selector: 'svg-icon',
  template: '',
  styleUrls: ['./svg-icon.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class SvgIconComponent implements OnChanges, OnInit {
  @Input({ required: true })
  src: string;

  private readonly svgChanged$ = new BehaviorSubject<string>(undefined);

  constructor(
    private readonly elementRef: ElementRef<HTMLElement>,
    private readonly svgService: SvgService,
    private readonly destroyRef: DestroyRef,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if ('src' in changes) {
      this.svgChanged$.next(this.src);
    }
  }

  ngOnInit(): void {
    this.svgChanged$
      .pipe(
        filter(Boolean),
        switchMap(() => this.svgService.isInitialized$),
        filter(Boolean),
        /* Use takeUntilDestroyed if your Angular version >= 17, otherwise use takeUntil + Subject<void> + ngOnDestroy */
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.loadSvg(this.src));
  }

  private loadSvg(src: string): void {
    const svgElement = this.svgService.getSvg(src);

    this.elementRef.nativeElement.innerHTML = null;
    this.elementRef.nativeElement.appendChild(svgElement);
  }
}
