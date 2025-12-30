import { Component, Input } from '@angular/core';
import { TrackModel } from 'src/app/core/models/track.model';

@Component({
  selector: 'app-card-player',
  templateUrl: './card-player.component.html',
  styleUrls: ['./card-player.component.css']
})
export class CardPlayerComponent {
  @Input() mode: 'small' | 'big' = 'big';
  @Input() track!: TrackModel;
}
