import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dashboard-item',
  styleUrl: './dashboard-item.css',
  templateUrl: './dashboard-item.html',
})
export class DashboardItem {
  image = input.required<{ src: string; alt: string }>()
  title = input.required<string>()
}
