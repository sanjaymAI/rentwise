
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth.service';

@Component({
  selector: 'rw-tenant-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tenant-page">
      <div class="welcome-card">
        <div class="eyebrow">TENANT WORKSPACE</div>
        <h1>Welcome, {{ auth.currentUser?.username }}.</h1>
        <p>Your personal rental workspace.</p>
        <div class="role-badge">TENANT ACCOUNT</div>
      </div>

      <div class="info-grid">
        <div class="info-card">
          <span class="icon">⌂</span>
          <h3>My Rental</h3>
          <p>Your assigned property and rental details will be available here.</p>
          <span class="tag">TENANT ACCESS</span>
        </div>

        <div class="info-card">
          <span class="icon">₹</span>
          <h3>My Rent</h3>
          <p>View rent invoices, payment status and your rental history.</p>
          <span class="tag">TENANT ACCESS</span>
        </div>

        <div class="info-card">
          <span class="icon">⚙</span>
          <h3>Maintenance</h3>
          <p>Submit and track maintenance requests for your rental unit.</p>
          <span class="tag">TENANT ACCESS</span>
        </div>
      </div>

      <div class="notice">
        <strong>Tenant portal initialized</strong>
        <p>
          Your login is restricted to the tenant workspace.
          Tenant-specific data integration is the next stage.
        </p>
      </div>
    </div>
  `,
  styles: [`
    :host {display:block;color:#e7edf3;font-family:'DM Sans',sans-serif}
    .tenant-page {max-width:1200px;margin:auto}
    .welcome-card {
      padding:30px;
      background:linear-gradient(120deg,rgba(0,201,183,.09),rgba(36,113,180,.06));
      border:1px solid rgba(0,201,183,.18);
      border-radius:12px;
      margin-bottom:24px;
    }
    .eyebrow {color:#00c9b7;font-size:10px;letter-spacing:1.6px;font-weight:700}
    h1 {font-family:'Space Grotesk',sans-serif;font-size:30px;margin:14px 0 8px}
    .welcome-card p {color:#8ca1b2;font-size:13px}
    .role-badge {
      display:inline-block;margin-top:15px;padding:7px 10px;
      color:#66e2d5;background:rgba(0,201,183,.09);
      border:1px solid rgba(0,201,183,.18);border-radius:5px;font-size:10px;
    }
    .info-grid {display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
    .info-card {
      padding:23px;background:rgba(13,24,34,.7);
      border:1px solid rgba(140,176,195,.12);border-radius:10px;
    }
    .icon {font-size:25px;color:#00c9b7}
    h3 {font-size:15px;margin:15px 0 9px}
    .info-card p {color:#8296a6;font-size:12px;line-height:1.7;min-height:42px}
    .tag {font-size:9px;letter-spacing:1px;color:#59d8c8}
    .notice {
      margin-top:20px;padding:18px 20px;
      background:rgba(20,34,46,.6);
      border:1px solid rgba(140,176,195,.12);border-radius:8px;
    }
    .notice strong {font-size:12px;color:#d7e5ec}
    .notice p {color:#8296a6;font-size:12px;line-height:1.6}
    @media(max-width:800px){.info-grid{grid-template-columns:1fr}}
  `]
})
export class TenantDashboardComponent {
  constructor(public auth: AuthService) {}
}
