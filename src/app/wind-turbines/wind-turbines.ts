import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-wind-turbines',
  styleUrl: './wind-turbines.scss',
  templateUrl: './wind-turbines.html',
  host: {
    '[class.paused]': 'isPaused()',
  },
})
export class WindTurbines {
  protected readonly isPaused = signal(false);

  protected toggleAnimation(): void {
    this.isPaused.update((paused) => !paused);
  }
}
