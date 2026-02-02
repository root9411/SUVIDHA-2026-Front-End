import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { LayoutService } from './core/services/layouts/layout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div [class.admin-mode]="isAdminLayout" 
         [class.kiosk-mode]="isKioskLayout">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .admin-mode {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    .kiosk-mode {
      font-family: 'Arial', sans-serif;
      -webkit-touch-callout: none;
      -webkit-user-select: none;
      -khtml-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;
      user-select: none;
    }
  `]
})
export class App implements OnInit {
  private layoutService = inject(LayoutService);
  
  get isAdminLayout() {
    return this.layoutService.isAdminLayout();
  }
  
  get isKioskLayout() {
    return this.layoutService.isKioskLayout();
  }
  
  ngOnInit() {
    // Initialize layout based on current route
    const path = window.location.pathname;
    if (path.startsWith('/admin')) {
      this.layoutService.setLayout('admin');
    } else if (path.startsWith('/kiosk')) {
      this.layoutService.setLayout('kiosk');
    } else {
      this.layoutService.setLayout('public');
    }
  }
}