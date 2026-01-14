import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent {

  @Output() callback: EventEmitter<any> = new EventEmitter<any>();
  src: string = '';

  callSearch(term: string) {
    if (term.length > 3)
    this.callback.emit(term);
  }
}
