import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: 'img[appImgBroken]'
})
export class ImgBrokenDirective {

  constructor(private elementRef: ElementRef) { }

  @HostListener('error') handleError() {
    const nativeElement: HTMLImageElement = this.elementRef.nativeElement;
    nativeElement.src = "../../../assets/images/img-broken.jpg";
    console.log("Está imágen está rota", this.elementRef);
  }
}
