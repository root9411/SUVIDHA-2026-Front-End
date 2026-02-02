import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-kiosk-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="kiosk-layout">
      <div class="kiosk-header">
        <h1>Kiosk Mode</h1>
        <div class="timer" *ngIf="showTimer">Session: {{ timer }}s</div>
      </div>
      <main class="kiosk-content">
        <router-outlet></router-outlet>
      </main>
      <div class="kiosk-footer">
        <button class="emergency-btn">Emergency</button>
        <button class="help-btn">Help</button>
      </div>
    </div>
  `,
  styles: [`
    .kiosk-layout {
      width: 100vw;
      height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      display: flex;
      flex-direction: column;
    }
    .kiosk-header {
      padding: 20px;
      text-align: center;
      background: rgba(0,0,0,0.2);
    }
    .kiosk-content {
      flex: 1;
      padding: 20px;
      overflow-y: auto;
    }
    .kiosk-footer {
      padding: 20px;
      display: flex;
      justify-content: space-between;
      background: rgba(0,0,0,0.3);
    }
    .emergency-btn, .help-btn {
      padding: 15px 30px;
      font-size: 18px;
      border: none;
      border-radius: 50px;
      cursor: pointer;
    }
    .emergency-btn {
      background: #dc3545;
      color: white;
    }
    .help-btn {
      background: #ffc107;
      color: black;
    }
    .timer {
      position: absolute;
      top: 20px;
      right: 20px;
      font-size: 18px;
    }
  `]
})
export class KioskLayoutComponent {
  showTimer = true;
  timer = 300; // 5 minutes in seconds
}