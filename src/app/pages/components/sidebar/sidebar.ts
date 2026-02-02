import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar">
      <ul class="menu">
        <li>
          <a routerLink="/admin/dashboard" routerLinkActive="active">
            <span class="icon">📊</span>
            <span>Dashboard</span>
          </a>
        </li>
        <li>
          <a routerLink="/admin/users" routerLinkActive="active">
            <span class="icon">👥</span>
            <span>Users</span>
          </a>
        </li>
        <li>
          <a routerLink="/admin/reports" routerLinkActive="active">
            <span class="icon">📈</span>
            <span>Reports</span>
          </a>
        </li>
        <li>
          <a routerLink="/admin/settings" routerLinkActive="active">
            <span class="icon">⚙️</span>
            <span>Settings</span>
          </a>
        </li>
      </ul>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 250px;
      background: #2c3e50;
      color: white;
      height: calc(100vh - 60px);
    }
    .menu {
      list-style: none;
      padding: 20px 0;
    }
    .menu li {
      margin: 10px 0;
    }
    .menu a {
      display: flex;
      align-items: center;
      padding: 15px 20px;
      color: #bdc3c7;
      text-decoration: none;
      transition: all 0.3s;
    }
    .menu a:hover, .menu a.active {
      background: #34495e;
      color: white;
    }
    .menu .icon {
      margin-right: 10px;
      font-size: 20px;
    }
  `]
})
export class SidebarComponent {}