import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Nav } from './pages/nav/nav';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('login');
  constructor(public router: Router) {}
  deleteNav(): boolean {
    return this.router.url === '/login' || this.router.url === '/register';
  }
}
