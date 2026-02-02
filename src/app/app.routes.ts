import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { kioskGuard } from './core/guards/kiosk-guard';

export const routes: Routes = [
  // Public routes
  {
    path: 'login',
    loadComponent: () => 
      import('./pages/auth/login-component/login-component')
        .then(m => m.LoginComponent)
  },
  
  // Kiosk routes with Kiosk Layout
  {
    path: 'kiosk',
    loadComponent: () => 
      import('./pages/layouts/kiosk-layout/kiosk-layout')
        .then(m => m.KioskLayoutComponent),
    // canActivate: [kioskGuard],
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'home',
        loadComponent: () => 
          import('./pages/kiosk/home-component/home-component')
            .then(m => m.HomeComponent)
      },
      

    ]
  },
  
  // Admin routes with Admin Layout
  {
    path: 'admin',
    loadComponent: () => 
      import('./pages/layouts/admin-layout/admin-layout')
        .then(m => m.AdminLayoutComponent),
    // canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => 
          import('./pages/admin/dashboard/dashboard')
            .then(m => m.Dashboard)
      },
    ]
  },
  
  // Default redirect
  {
    path: '',
    redirectTo: '/kiosk/home',
    pathMatch: 'full'
  },
  
  // 404 page
//   {
//     path: '**',
//     loadComponent: () => 
//       import('./pages/not-found/not-found.component')
//         .then(m => m.NotFoundComponent)
//   }
];