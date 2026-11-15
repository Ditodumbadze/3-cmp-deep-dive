import { Component } from '@angular/core';
import { NewTicket } from './new-ticket/new-ticket';

@Component({
  imports: [NewTicket],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {
  
}
