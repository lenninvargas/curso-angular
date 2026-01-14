import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TrackModel } from '@core/models/track.model';
import { map, Observable } from 'rxjs';
import { environment } from 'src/app/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class TracksService {

  private readonly URL = environment.api;

  constructor(private httpClient: HttpClient) {
  }

  getAllTracks$(): Observable<any> {
    return this.httpClient.get<any>(`${this.URL}/tracks`).pipe(
      map((response) => {
        return response.data;
      })
    );
  }

  getAllElectronic$(): Observable<any> {
    return this.httpClient.get<any>(`${this.URL}/tracks`).pipe(
      map((response) => {
        return response.data.reverse();
      })
    );
  }
}
