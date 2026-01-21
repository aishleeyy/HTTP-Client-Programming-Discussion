import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Httpclient } from './httpclient';
import { User } from './user.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('http-client-demo');
  httpusers: User[] = [];

  constructor(private httpClient: Httpclient) {}

  ngOnInit(): void {
    this.httpClient.getUsersRemotely().subscribe({
      next: (data) => {
        this.httpusers = data;
        console.log('Users loaded:', this.httpusers);
      },
      error: (error) => {
        console.error('Error loading users:', error);
      }
    });
  }
}
