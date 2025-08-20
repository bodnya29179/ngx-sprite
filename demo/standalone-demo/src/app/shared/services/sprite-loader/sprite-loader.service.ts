import { inject, Injectable } from '@angular/core';
import { HttpBackend, HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SpriteLoaderService {
  private readonly http: HttpClient = new HttpClient(inject(HttpBackend));

  getSvgSprite(): Observable<string> {
    return this.http.get('./assets/sprite/svg-sprite.svg', { responseType: 'text' });
  }
}
