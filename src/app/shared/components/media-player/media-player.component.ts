import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MediaService } from '@shared/services/media.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-media-player',
  templateUrl: './media-player.component.html',
  styleUrls: ['./media-player.component.css']
})
export class MediaPlayerComponent implements OnInit, OnDestroy {

  @ViewChild('progressBar') progressBar: ElementRef = new ElementRef(null);
  observerList$: Array<Subscription> = [];
  state: string = 'pause';

  constructor(public mediaService: MediaService) {
  }

  ngOnInit(): void {
    const observer$ = this.mediaService.playStatus$.subscribe(status => {
      this.state = status;
      console.log('Player State Updated:', status);
    });
    this.observerList$.push(observer$);
  }

  ngOnDestroy(): void {
    console.log('MediaPlayerComponent destroyed');
    this.observerList$.forEach(sub => sub.unsubscribe());
  }

  handlePosition(event: any): void {
    const { clientX } = event;
    const elNative = this.progressBar.nativeElement as HTMLElement;
    const { x, width } = elNative.getBoundingClientRect();
    const clickPosition = clientX - x;
    const porcentage = clickPosition * 100 / width;
    console.log('Click percentage:', porcentage);
    this.mediaService.setSeekAudio(porcentage);
  }

}
