
import { Routes } from '@angular/router';

import { DashboardComponent } from './dashboard.component';
import { RecordsComponent } from './records.component';
import { RentPaymentsComponent } from './rent-payments.component';

import { LoginComponent } from './login.component';
import { TenantDashboardComponent } from './tenant-dashboard.component';

import { AuthGuard } from './auth.guard';
import { RoleGuard } from './role.guard';

export const routes: Routes = [

  // LOGIN
  {
    path: 'login',
    component: LoginComponent
  },

  // TENANT PORTAL
  {
    path: 'tenant',
    component: TenantDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['TENANT'] }
  },

  // ADMIN DASHBOARD
  {
    path: '',
    component: DashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN'] }
  },

  // ADMIN PROPERTY MANAGEMENT
  {
    path: 'properties',
    component: RecordsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { kind: 'properties', roles: ['ADMIN'] }
  },

  {
    path: 'units',
    component: RecordsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { kind: 'units', roles: ['ADMIN'] }
  },

  {
    path: 'tenants',
    component: RecordsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { kind: 'tenants', roles: ['ADMIN'] }
  },

  {
    path: 'leases',
    component: RecordsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { kind: 'leases', roles: ['ADMIN'] }
  },

  {
    path: 'maintenance',
    component: RecordsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { kind: 'maintenance', roles: ['ADMIN'] }
  },

  {
    path: 'rent-payments',
    component: RentPaymentsComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN'] }
  },

  // DEFAULT
  {
    path: '**',
    redirectTo: ''
  }
];
