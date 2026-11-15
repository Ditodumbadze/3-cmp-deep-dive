import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-server-status',
  styleUrl: './server-status.css',
  templateUrl: './server-status.html',
})
export class ServerStatus implements OnInit {
  currentStatus = signal<'online' | 'offline' | 'unknown'>('unknown');
  private destroyRef = inject(DestroyRef);
  ngOnInit() {
    const interval = setInterval(() => {
      const rnd = Math.random();
      if (rnd < 0.5) {
        this.currentStatus.set('online');
      } else if (rnd < 0.9) {
        this.currentStatus.set('offline');
      } else {
        this.currentStatus.set('unknown');
      }
    }, 5000);
    this.destroyRef.onDestroy(() => clearInterval(interval));
  }


}
