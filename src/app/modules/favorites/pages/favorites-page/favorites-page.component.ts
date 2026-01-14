import { Component, OnDestroy, OnInit } from '@angular/core';
import { DataServiceService } from '@shared/services/data-service.service';
import { MessageService } from '@shared/services/message.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-favorites-page',
  templateUrl: './favorites-page.component.html',
  styleUrls: ['./favorites-page.component.css']
})
export class FavoritesPageComponent implements OnInit, OnDestroy {

  private suscripcion: Subscription = new Subscription();
  private messageSuscripcion: Subscription = new Subscription();

  constructor(private dataService: DataServiceService,
    private messageService: MessageService) { }

  ngOnInit(): void {
    this.suscripcion = this.dataService.currentData.subscribe(data => {
      console.log('Dato de estado:', data);
    })

    this.messageSuscripcion = this.messageService.message$.subscribe(message => {
      console.log('Mensaje recibido:', message);
    })
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
    this.messageSuscripcion.unsubscribe();
  }
}
