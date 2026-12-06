
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from './api.service';
import {
  Dashboard,
  Lease,
  MaintenanceRequest,
  Unit,
  Tenant,
  Property
} from './models';

@Component({
  selector: 'rw-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  styleUrl: './dashboard.component.css',

  template: `
    <section class="page dashboard-page">

      <!-- HERO -->
      <div class="hero">
        <div>
          <div class="eyebrow">
            {{ today | date:'EEEE, MMMM d, y' | uppercase }}
            · PORTFOLIO SNAPSHOT
          </div>

          <h1>
            {{ greeting }}.<br />
            <em>Here's your portfolio.</em>
          </h1>

          <p>
            Stay ahead of leases, keep units moving, and catch the
            little things before they become big ones.
          </p>

          <div class="hero-actions">
            <a class="button light" routerLink="/leases">
              Manage leases ↗
            </a>

            <a class="button ghost" routerLink="/maintenance">
              Maintenance queue
            </a>

            <button
              class="button ghost"
              type="button"
              (click)="refresh()"
              [disabled]="loading"
            >
              {{ loading ? 'Refreshing…' : '↻ Refresh dashboard' }}
            </button>
          </div>
        </div>

        <div class="hero-art">
          <div class="orb"></div>

          <div class="building">
            <div class="building-roof"></div>

            <div class="building-grid">
              <i *ngFor="let x of windows"></i>
            </div>
          </div>

          <div class="art-caption">
            <span class="pulse"></span>
            Portfolio overview
          </div>
        </div>
      </div>

      <!-- ERROR MESSAGE -->
      <div class="dashboard-error" *ngIf="error">
        <strong>Dashboard update failed.</strong>
        <p>{{ error }}</p>

        <button class="button primary" (click)="refresh()">
          Try again
        </button>
      </div>

      <!-- KPI CARDS -->
      <div class="stat-grid">

        <div class="stat-card">
          <div class="stat-top">
            <span>Properties</span>
            <span class="stat-icon sage">⌂</span>
          </div>
          <strong>{{ propertyCount }}</strong>
          <small>Across your portfolio</small>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Total units</span>
            <span class="stat-icon clay">▦</span>
          </div>
          <strong>{{ unitCount }}</strong>
          <small>{{ occupiedCount }} currently occupied</small>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Vacancies</span>
            <span class="stat-icon mint">◌</span>
          </div>
          <strong>{{ vacantCount }}</strong>
          <small>Units available</small>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Active leases</span>
            <span class="stat-icon yellow">▤</span>
          </div>
          <strong>{{ activeLeaseCount }}</strong>
          <small>{{ expiringCount }} expiring within 60 days</small>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Occupancy rate</span>
            <span class="stat-icon sage">%</span>
          </div>
          <strong>{{ occupancy }}%</strong>
          <small>Units currently occupied</small>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Tenants</span>
            <span class="stat-icon clay">♙</span>
          </div>
          <strong>{{ tenantCount }}</strong>
          <small>Registered tenant records</small>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Expected monthly rent</span>
            <span class="stat-icon mint">₹</span>
          </div>
          <strong>{{ expectedRent | currency:'INR':'symbol':'1.0-0' }}</strong>
          <small>Based on occupied unit rents</small>
        </div>

        <div class="stat-card">
          <div class="stat-top">
            <span>Open maintenance</span>
            <span class="stat-icon yellow">⚒</span>
          </div>
          <strong>{{ openMaintenanceCount }}</strong>
          <small>Requests awaiting resolution</small>
        </div>

      </div>

      <!-- MAIN DASHBOARD GRID -->
      <div class="content-grid">

        <!-- OCCUPANCY -->
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Unit occupancy</h2>
              <p>Current availability at a glance</p>
            </div>
            <a routerLink="/units">View units ↗</a>
          </div>

          <div class="occupancy">
            <div class="ring" [style.--occupied]="occupancy + '%'">
              <div>
                <strong>{{ occupancy }}%</strong>
                <small>occupied</small>
              </div>
            </div>

            <div class="legend">
              <div>
                <i class="dot dark"></i>
                <div>
                  <strong>{{ occupiedCount }} units</strong>
                  <small>Occupied</small>
                </div>
              </div>

              <div>
                <i class="dot green"></i>
                <div>
                  <strong>{{ vacantCount }} units</strong>
                  <small>Vacant / available</small>
                </div>
              </div>

              <div>
                <i class="dot amber"></i>
                <div>
                  <strong>{{ maintenanceUnitCount }} units</strong>
                  <small>Under maintenance</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ATTENTION -->
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Heads up</h2>
              <p>Items that may need your attention</p>
            </div>
            <span class="attention-count">{{ attentionCount }} items</span>
          </div>

          <div class="attention-row">
            <span class="attention-icon amber">⌛</span>
            <div>
              <strong>Leases nearing expiry</strong>
              <small>Within the next 60 days</small>
            </div>
            <b>{{ expiringCount }}</b>
          </div>

          <div class="attention-row">
            <span class="attention-icon coral">⚒</span>
            <div>
              <strong>Open maintenance</strong>
              <small>Requests not yet resolved</small>
            </div>
            <b>{{ openMaintenanceCount }}</b>
          </div>

          <div class="attention-row">
            <span class="attention-icon sage">⌂</span>
            <div>
              <strong>Available units</strong>
              <small>Ready to be leased</small>
            </div>
            <b>{{ vacantCount }}</b>
          </div>

          <a class="attention-link" routerLink="/maintenance">
            Review operations →
          </a>
        </div>

      </div>

      <!-- LOWER DASHBOARD GRID -->
      <div class="bottom-grid">

        <!-- LEASES -->
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Lease timeline</h2>
              <p>Upcoming lease expirations</p>
            </div>
            <a routerLink="/leases">All leases ↗</a>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Lease</th>
                  <th>Tenant</th>
                  <th>Unit</th>
                  <th>End date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr *ngFor="let l of recentLeases">
                  <td><b>{{ l.leaseNumber }}</b></td>
                  <td>{{ l.tenantName || '—' }}</td>
                  <td>{{ l.unitNumber || '—' }}</td>
                  <td>{{ l.endDate | date:'mediumDate' }}</td>
                  <td>
                    <span
                      class="badge"
                      [class.green]="l.leaseStatus === 'Active'"
                      [class.amber]="l.leaseStatus !== 'Active'"
                    >
                      {{ l.leaseStatus }}
                    </span>
                  </td>
                </tr>

                <tr *ngIf="recentLeases.length === 0">
                  <td colspan="5" class="empty">
                    No lease records yet. Create one from the Leases page.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- MAINTENANCE -->
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Maintenance pulse</h2>
              <p>Latest reported issues</p>
            </div>
            <a routerLink="/maintenance">Queue ↗</a>
          </div>

          <div class="maintenance-mini" *ngFor="let r of recentRequests">
            <div
              class="issue-dot"
              [class.high]="r.priority === 'High'"
            ></div>

            <div>
              <strong>{{ r.issueCategory }}</strong>
              <small>
                {{ r.unitNumber || 'Unit' }} ·
                {{ r.requestDate | date:'mediumDate' }}
              </small>
            </div>

            <span
              class="badge"
              [class.green]="r.status === 'Resolved'"
              [class.amber]="r.status !== 'Resolved'"
            >
              {{ r.status }}
            </span>
          </div>

          <div *ngIf="recentRequests.length === 0" class="empty">
            No maintenance requests to show.
          </div>
        </div>

      </div>

    </section>
  `
})
export class DashboardComponent implements OnInit {

  d?: Dashboard;

  properties: Property[] = [];
  units: Unit[] = [];
  tenants: Tenant[] = [];

  leases: Lease[] = [];
  requests: MaintenanceRequest[] = [];

  windows = Array.from({ length: 24 });

  today = new Date();
  greeting = 'Good morning';

  occupancy = 0;

  loading = false;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.updateGreeting();
    this.refresh();
  }

  updateGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
      this.greeting = 'Good morning';
    } else if (hour < 17) {
      this.greeting = 'Good afternoon';
    } else {
      this.greeting = 'Good evening';
    }
  }

  refresh() {
    this.loading = true;
    this.error = '';

    this.api.dashboard().subscribe({
      next: (x: Dashboard) => {
        this.d = x;
      },
      error: () => {
        this.error = 'Unable to load dashboard statistics. Check that the backend is running.';
      }
    });

    this.api.properties().subscribe({
      next: (x: Property[]) => {
        this.properties = x;
      },
      error: () => {
        this.error = 'Unable to load properties.';
      }
    });

    this.api.units().subscribe({
      next: (x: Unit[]) => {
        this.units = x;
        this.calculateOccupancy();
      },
      error: () => {
        this.error = 'Unable to load rental units.';
      }
    });

    this.api.tenants().subscribe({
      next: (x: Tenant[]) => {
        this.tenants = x;
      },
      error: () => {
        this.error = 'Unable to load tenants.';
      }
    });

    this.api.leases().subscribe({
      next: (x: Lease[]) => {
        this.leases = x;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load leases.';
        this.loading = false;
      }
    });

    this.api.requests().subscribe({
      next: (x: MaintenanceRequest[]) => {
        this.requests = x;
      },
      error: () => {
        this.error = 'Unable to load maintenance requests.';
      }
    });
  }

  calculateOccupancy() {
    if (this.units.length > 0) {
      this.occupancy = Math.round(
        (this.occupiedCount / this.units.length) * 100
      );
    } else {
      this.occupancy = 0;
    }
  }

  get propertyCount(): number {
    return this.properties.length || this.d?.properties || 0;
  }

  get unitCount(): number {
    return this.units.length || this.d?.units || 0;
  }

  get occupiedCount(): number {
    const actual = this.units.filter(
      u => u.unitStatus === 'Occupied'
    ).length;
    return actual || this.d?.occupiedUnits || 0;
  }

  get vacantCount(): number {
    const actual = this.units.filter(
      u => u.unitStatus === 'Vacant'
    ).length;
    return actual || this.d?.vacantUnits || 0;
  }

  get maintenanceUnitCount(): number {
    return this.units.filter(
      u => u.unitStatus === 'Maintenance'
    ).length;
  }

  get tenantCount(): number {
    return this.tenants.length;
  }

  get activeLeaseCount(): number {
    const actual = this.leases.filter(
      l => l.leaseStatus === 'Active'
    ).length;
    return actual || this.d?.activeLeases || 0;
  }

  get expectedRent(): number {
    return this.units
      .filter(u => u.unitStatus === 'Occupied')
      .reduce(
        (total, unit) => total + Number(unit.monthlyRent || 0),
        0
      );
  }

  get openMaintenanceCount(): number {
    const actual = this.requests.filter(
      r => r.status !== 'Resolved'
    ).length;
    return actual || this.d?.openMaintenance || 0;
  }

  get expiringCount(): number {
    const now = new Date();
    const limit = new Date();
    limit.setDate(limit.getDate() + 60);

    return this.leases.filter(l => {
      if (l.leaseStatus !== 'Active' || !l.endDate) {
        return false;
      }
      const end = new Date(l.endDate);
      return end >= now && end <= limit;
    }).length || this.d?.leasesExpiringSoon || 0;
  }

  get attentionCount(): number {
    return (
      this.expiringCount +
      this.openMaintenanceCount +
      this.vacantCount
    );
  }

  get recentLeases(): Lease[] {
    return [...this.leases]
      .sort((a, b) =>
        new Date(a.endDate).getTime() -
        new Date(b.endDate).getTime()
      )
      .slice(0, 5);
  }

  get recentRequests(): MaintenanceRequest[] {
    return [...this.requests]
      .sort((a, b) =>
        new Date(b.requestDate).getTime() -
        new Date(a.requestDate).getTime()
      )
      .slice(0, 4);
  }
}
