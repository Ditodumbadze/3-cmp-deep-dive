import { Component, input, output, signal } from '@angular/core';
import { Ticket } from '../ticket-model';

@Component({
  imports: [],
  selector: 'app-ticket',
  styleUrl: './ticket.css',
  templateUrl: './ticket.html',
})
export class TicketComponent {
  data = input.required<Ticket>()
  close = output()
  detailsViseble = signal(false)

  onToggleDetails() {
    this.detailsViseble.update((wasVisible) => !wasVisible)
  }
onMarkAsCompleted(){
  this.close.emit()
}
}
