import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Property,
  Unit,
  Tenant,
  Lease,
  MaintenanceRequest,
  Dashboard
} from './models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private base = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // DASHBOARD
  dashboard() {
    return this.http.get<Dashboard>(`${this.base}/dashboard`);
  }

  // PROPERTIES
  properties() {
    return this.http.get<Property[]>(`${this.base}/properties`);
  }

  saveProperty(x: Property) {
    return x.id
      ? this.http.put<Property>(`${this.base}/properties/${x.id}`, x)
      : this.http.post<Property>(`${this.base}/properties`, x);
  }

  deleteProperty(id: number) {
    return this.http.delete(`${this.base}/properties/${id}`);
  }

  // UNITS
  units() {
    return this.http.get<Unit[]>(`${this.base}/units`);
  }

  saveUnit(x: Unit) {
    return x.id
      ? this.http.put<Unit>(`${this.base}/units/${x.id}`, x)
      : this.http.post<Unit>(`${this.base}/units`, x);
  }

  deleteUnit(id: number) {
    return this.http.delete(`${this.base}/units/${id}`);
  }

  // TENANTS
  tenants() {
    return this.http.get<Tenant[]>(`${this.base}/tenants`);
  }

  saveTenant(x: Tenant) {
    return x.id
      ? this.http.put<Tenant>(`${this.base}/tenants/${x.id}`, x)
      : this.http.post<Tenant>(`${this.base}/tenants`, x);
  }

  deleteTenant(id: number) {
    return this.http.delete(`${this.base}/tenants/${id}`);
  }

  // LEASES
  leases() {
    return this.http.get<Lease[]>(`${this.base}/leases`);
  }

  saveLease(x: Lease) {
    return x.id
      ? this.http.put<Lease>(`${this.base}/leases/${x.id}`, x)
      : this.http.post<Lease>(`${this.base}/leases`, x);
  }

  deleteLease(id: number) {
    return this.http.delete(`${this.base}/leases/${id}`);
  }

  // MAINTENANCE
  requests() {
    return this.http.get<MaintenanceRequest[]>(
      `${this.base}/maintenance-requests`
    );
  }

  saveRequest(x: MaintenanceRequest) {
    return x.id
      ? this.http.put<MaintenanceRequest>(
          `${this.base}/maintenance-requests/${x.id}`, x
        )
      : this.http.post<MaintenanceRequest>(
          `${this.base}/maintenance-requests`, x
        );
  }

  deleteRequest(id: number) {
    return this.http.delete(`${this.base}/maintenance-requests/${id}`);
  }

  // RENT INVOICES
  invoices() {
    return this.http.get<any[]>(`${this.base}/rent/invoices`);
  }

  invoice(id: number) {
    return this.http.get<any>(`${this.base}/rent/invoices/${id}`);
  }

  invoicesByLease(leaseId: number) {
    return this.http.get<any[]>(
      `${this.base}/rent/leases/${leaseId}/invoices`
    );
  }

  generateInvoice(data: {
    leaseId: number;
    billingMonth: string;
  }) {
    return this.http.post<any>(
      `${this.base}/rent/invoices`, data
    );
  }

  // PAYMENTS
  payments() {
    return this.http.get<any[]>(`${this.base}/rent/payments`);
  }

  paymentsByInvoice(invoiceId: number) {
    return this.http.get<any[]>(
      `${this.base}/rent/invoices/${invoiceId}/payments`
    );
  }

  recordPayment(data: {
    invoiceId: number;
    amount: number;
    paymentDate: string;
    paymentMethod: string;
    notes: string;
  }) {
    return this.http.post<any>(
      `${this.base}/rent/payments`, data
    );
  }

  // RENT SUMMARY
  rentSummary() {
    return this.http.get<any>(`${this.base}/rent/summary`);
  }
}