import { Component, input, ViewEncapsulation } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-control',
  styleUrl: './control.css',
  templateUrl: './control.html',
  encapsulation: ViewEncapsulation.None
})
export class Control {
  label = input.required<string>();
}
