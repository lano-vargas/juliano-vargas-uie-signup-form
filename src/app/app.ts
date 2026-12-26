import { Component, signal } from '@angular/core';
import { Signup } from './signup/signup';
import { NgOptimizedImage } from '@angular/common';
import { WindTurbines } from './wind-turbines/wind-turbines';

@Component({
  imports: [Signup, NgOptimizedImage, WindTurbines],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Stay in the loop');
}
