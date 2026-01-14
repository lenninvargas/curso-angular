import { Component, Input } from '@angular/core';
import { TrackModel } from '@core/models/track.model';
import { TracksService } from '@modules/tracks/services/tracks.service';

@Component({
  selector: 'app-play-list-body',
  templateUrl: './play-list-body.component.html',
  styleUrls: ['./play-list-body.component.css']
})
export class PlayListBodyComponent {

  @Input() tracks: Array<TrackModel> = [];
  orderField: 'name' | 'album' = 'name';
  orderType: 'asc' | 'desc' | '' = '';

  constructor(private tracksService: TracksService) { }

  ngOnInit() {
    /* this.tracksService.getAllTracks$().subscribe(tracks => {
      this.tracks = tracks;
    }) */
  }

  changeOrder(field: 'name' | 'album') {

    if (this.orderField !== field) {
      this.orderField = field;
      this.orderType = 'asc';
      return;
    }

    if (this.orderType === '') {
      this.orderType = 'asc';
    } else if (this.orderType === 'asc') {
      this.orderType = 'desc';
    } else {
      this.orderType = '';
    }
  }

}
