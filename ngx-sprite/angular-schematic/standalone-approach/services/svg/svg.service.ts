import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, firstValueFrom, Observable } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';
import { SpriteLoaderService } from '../sprite-loader/sprite-loader.service';

const SPACE_REGEX = /\s+/g;
const FILENAME_SPACE_REPLACEMENT = '_';
const FOLDER_PATH_REPLACEMENT = '--';
const PATH_SEPARATOR = '/';

@Injectable({ providedIn: 'root' })
export class SvgService {
  private svgSprite: SVGSVGElement;

  private readonly spriteLoaderService = inject(SpriteLoaderService);
  private readonly isSpriteInitialized$ = new BehaviorSubject<boolean>(false);

  constructor() {
    if (!this.svgSprite) {
      this.initializeSprite();
    }
  }

  get isInitialized$(): Observable<boolean> {
    return this.isSpriteInitialized$;
  }

  getSvg(iconName: string): SVGSVGElement {
    const svgElement = this.getSvgElement(iconName);

    if (!svgElement) {
      throw new Error(`Icon with name ${ iconName } not found`);
    }

    return svgElement;
  }

  private async initializeSprite(): Promise<void> {
    const svgSprite = await firstValueFrom(this.spriteLoaderService.getSvgSprite());

    const div = document.createElement('div');
    div.innerHTML = svgSprite;

    this.svgSprite = div.children[0].cloneNode(true) as SVGSVGElement;
    this.isSpriteInitialized$.next(true);
  }

  private getSvgElement(iconName: string): SVGSVGElement {
    const iconId = this.convertRelativePathToId(iconName);
    const svgElement = this.svgSprite.getElementById(iconId) as SVGSVGElement;

    return this.makeUniqueIds(svgElement);
  }

  private makeUniqueIds(svgElement: SVGSVGElement): SVGSVGElement {
    if (!svgElement) {
      return svgElement;
    }

    const clonedSvg = svgElement.cloneNode(true) as SVGSVGElement;
    const elementsWithIds = clonedSvg.querySelectorAll('[id]');

    if (elementsWithIds.length) {
      const uniqueSuffix = uuidv4();

      elementsWithIds.forEach((element: Element) => {
        const oldId = element.id;
        const newId = oldId + uniqueSuffix;
        element.id = newId;

        this.replaceUrlReferences(clonedSvg, oldId, newId);
      });
    }

    return clonedSvg;
  }

  private replaceUrlReferences(svgElement: SVGSVGElement, oldId: string, newId: string): void {
    const elements = svgElement.querySelectorAll('[*|href], [style], [fill], [stroke], [filter], [clip-path], [mask], [marker-start], [marker-mid], [marker-end]');

    elements.forEach((element: Element) => {
      Array.from(element.attributes).forEach((attr: Attr) => {
        if (attr.value.includes(`url(#${ oldId })`)) {
          element.setAttribute(attr.name, attr.value.replace(`url(#${ oldId })`, `url(#${ newId })`));
        }
      });

      const hrefAttr = element.getAttribute('href') || element.getAttribute('xlink:href');

      if (hrefAttr && hrefAttr.includes(`#${ oldId }`)) {
        const attributeName = hrefAttr.startsWith('xlink:') ? 'xlink:href' : 'href';
        const value = hrefAttr.replace(`#${ oldId }`, `#${ newId }`);

        element.setAttribute(attributeName, value);
      }
    });
  }

  private convertRelativePathToId(relativePath: string): string {
    return relativePath
      .replace(SPACE_REGEX, FILENAME_SPACE_REPLACEMENT)
      .replaceAll(PATH_SEPARATOR, FOLDER_PATH_REPLACEMENT);
  }
}
