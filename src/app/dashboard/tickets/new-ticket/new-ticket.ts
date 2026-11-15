import { Component } from '@angular/core';
import { Button } from '../../../shared/button/button';
import { Control } from '../../../shared/control/control';

@Component({
  imports: [Button, Control],
  selector: 'app-new-ticket',
  styleUrl: './new-ticket.css',
  templateUrl: './new-ticket.html',
})
export class NewTicket {}
