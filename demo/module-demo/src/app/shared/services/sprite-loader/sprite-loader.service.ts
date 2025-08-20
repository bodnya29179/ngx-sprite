import { Injectable } from '@angular/core';
import { HttpBackend, HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class SpriteLoaderService {
  private readonly http: HttpClient;

  constructor(private readonly httpBackend: HttpBackend) {
    this.http = new HttpClient(httpBackend);
  }

  getSvgSprite(): Observable<string> {
    return this.http.get('./assets/sprite/svg-sprite.svg', { responseType: 'text' });
  }
}
