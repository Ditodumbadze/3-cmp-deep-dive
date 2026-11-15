import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Control } from '../../../shared/control/control';
import { Button } from '../../../shared/button/button';


@Component({
  imports: [ Control, Button, FormsModule],
  selector: 'app-new-ticket',
  styleUrl: './new-ticket.css',
  templateUrl: './new-ticket.html',
})
export class NewTicket {
add = output<{ title: string; text:string; }>();

  onsubmit( title: string, text: string, form: HTMLFormElement ) {
    this.add.emit({ title: title, text: text })
    form.reset();
  }
}
