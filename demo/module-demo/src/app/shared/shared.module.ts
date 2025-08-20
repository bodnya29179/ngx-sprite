import { ModuleWithProviders, NgModule } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { SvgIconComponent } from './components';
import { SpriteLoaderService, SvgService } from './services';

@NgModule({
  declarations: [SvgIconComponent],
  providers: [
    provideHttpClient(),
    SpriteLoaderService,
  ],
  exports: [SvgIconComponent],
})
export class SharedModule {
  static forRoot(): ModuleWithProviders<SharedModule> {
    return {
      ngModule: SharedModule,
      providers: [SvgService],
    };
  }
}
