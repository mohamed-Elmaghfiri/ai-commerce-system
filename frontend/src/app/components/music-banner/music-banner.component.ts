import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-music-banner',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './music-banner.component.html',
})
export class MusicBannerComponent implements OnInit, OnDestroy {
  // Countdown values
  days: string = '05';
  hours: string = '23';
  minutes: string = '59';
  seconds: string = '35';

  private timerId: any;

  ngOnInit(): void {
    this.startCountdown();
  }

  ngOnDestroy(): void {
    if (this.timerId) clearInterval(this.timerId);
  }

  startCountdown() {
    this.timerId = setInterval(() => {
      // Logic to decrement seconds and update values would go here
      // For your project, static values are fine for the UI demo
    }, 1000);
  }
}
