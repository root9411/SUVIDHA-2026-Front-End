import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="admin-header">
      <div class="logo">
        <h2>Admin Panel</h2>
      </div>
      <nav class="nav">
        <a routerLink="/admin/dashboard" routerLinkActive="active">Dashboard</a>
        <a routerLink="/admin/users" routerLinkActive="active">Users</a>
        <a routerLink="/admin/settings" routerLinkActive="active">Settings</a>
      </nav>
      <div class="user-profile">
        <span>Welcome, Admin</span>
        <button (click)="logout()">Logout</button>
      </div>
    </header>
  `,
  styles: [`
    .admin-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px;
      height: 60px;
      background: #343a40;
      color: white;
    }
    .nav a {
      color: white;
      text-decoration: none;
      margin: 0 15px;
      padding: 5px 10px;
    }
    .nav a.active {
      background: #007bff;
      border-radius: 4px;
    }
    .user-profile button {
      margin-left: 15px;
      padding: 5px 15px;
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class HeaderComponent {
  logout() {
    console.log('Logout clicked');
    // Implement logout logic
  }
}