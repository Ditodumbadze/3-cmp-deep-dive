import { Component } from '@angular/core';
import { NewTicket } from './new-ticket/new-ticket';
import type { Ticket } from './ticket-model';
import { TicketComponent } from './ticket/ticket';

@Component({
  imports: [NewTicket, TicketComponent],
  selector: 'app-tickets',
  styleUrl: './tickets.css',
  templateUrl: './tickets.html',
})
export class Tickets {
  tickets: Ticket[] = []

  onAdd(ticketdate: { title: string, text: string }) {
    const ticket: Ticket = {
      title: ticketdate.title,
      request: ticketdate.text,
      id: Math.random().toString(),
      status: 'open'
    }
    this.tickets.push(ticket)
  }

  onCloseTicket(id: string) {
    this.tickets = this.tickets.map((ticket) => {
      if (ticket.id === id){
        return {...ticket, status: 'closed'}
      }
      return ticket
    })
  }
}
