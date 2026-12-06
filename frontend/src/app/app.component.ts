
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { AuthService } from './auth.service';
import { filter } from 'rxjs';

@Component({
  selector: 'rw-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <!-- LOGIN ROUTE: no application sidebar -->
    <ng-container *ngIf="isLoginPage; else applicationShell">
      <router-outlet />
    </ng-container>

    <ng-template #applicationShell>

      <div class="ambient ambient-one"></div>
      <div class="ambient ambient-two"></div>
      <div class="ambient ambient-three"></div>
      <div class="background-grid"></div>

      <div class="shell">

        <aside class="sidebar">

          <div class="brand">
            <div class="brand-symbol">
              <svg viewBox="0 0 40 40" fill="none">
                <path d="M5 27L17 12L24 20L31 11L36 17"
                  stroke="currentColor" stroke-width="3"
                  stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M5 32H35"
                  stroke="currentColor" stroke-width="2"
                  stroke-linecap="round"/>
              </svg>
            </div>

            <div class="brand-text">
              <strong>RentWise</strong>
              <small>PROPERTY OPERATIONS</small>
            </div>
          </div>

          <div class="workspace-label">WORKSPACE</div>

          <nav class="navigation">

            <!-- ADMIN NAVIGATION -->
            <ng-container *ngIf="auth.isAdmin()">

              <a routerLink="/" routerLinkActive="active"
                 [routerLinkActiveOptions]="{exact:true}">
                <span class="nav-icon">⌂</span>
                <span>Overview</span>
              </a>

              <div class="section-label">PORTFOLIO</div>

              <a routerLink="/properties" routerLinkActive="active">
                <span class="nav-icon">▤</span>
                <span>Properties</span>
              </a>

              <a routerLink="/units" routerLinkActive="active">
                <span class="nav-icon">▦</span>
                <span>Rental units</span>
              </a>

              <a routerLink="/tenants" routerLinkActive="active">
                <span class="nav-icon">♙</span>
                <span>Tenants</span>
              </a>

              <a routerLink="/leases" routerLinkActive="active">
                <span class="nav-icon">▧</span>
                <span>Leases</span>
              </a>

              <div class="section-label operations-label">OPERATIONS</div>

              <a routerLink="/maintenance" routerLinkActive="active">
                <span class="nav-icon">⚙</span>
                <span>Maintenance</span>
              </a>

              <a routerLink="/rent-payments" routerLinkActive="active">
                <span class="nav-icon">₹</span>
                <span>Rent & Payments</span>
              </a>

            </ng-container>

            <!-- TENANT NAVIGATION -->
            <ng-container *ngIf="auth.isTenant()">

              <div class="section-label">TENANT PORTAL</div>

              <a routerLink="/tenant" routerLinkActive="active">
                <span class="nav-icon">⌂</span>
                <span>My Workspace</span>
              </a>

            </ng-container>

          </nav>

          <div class="sidebar-footer">

            <div class="workspace-card">
              <div class="workspace-avatar">
                {{ auth.currentUser?.username?.charAt(0)?.toUpperCase() || 'RW' }}
              </div>

              <div class="workspace-info">
                <strong>{{ auth.currentUser?.username }}</strong>
                <small>{{ auth.currentUser?.role }}</small>
              </div>

              <span class="status-indicator"></span>
            </div>

            <button class="logout-button" (click)="logout()">
              <span>↪</span>
              <span class="logout-text">Logout</span>
            </button>

            <div class="sidebar-version">
              RENTWISE <span>•</span> PROPERTY MANAGEMENT
            </div>

          </div>

        </aside>

        <main class="main">

          <header class="topbar">

            <div class="breadcrumb">
              <span>Workspace</span>
              <span class="breadcrumb-divider">/</span>
              <strong>{{ auth.isAdmin() ? 'Property administration' : 'Tenant portal' }}</strong>
            </div>

            <div class="topbar-right">

              <div class="portfolio-status">
                <span class="status-pulse"></span>
                <span>System active</span>
              </div>

              <div class="topbar-divider"></div>

              <div class="profile">
                <div class="profile-avatar">
                  {{ auth.currentUser?.username?.charAt(0)?.toUpperCase() || 'RW' }}
                </div>

                <div class="profile-details">
                  <strong>{{ auth.currentUser?.username }}</strong>
                  <small>{{ auth.currentUser?.role }}</small>
                </div>
              </div>

            </div>

          </header>

          <div class="page-wrapper">
            <router-outlet />
          </div>

        </main>

      </div>

    </ng-template>
  `,

  styles: [`
    :host {
      display:block;
      min-height:100vh;
      color:#e7edf3;
      font-family:'DM Sans',sans-serif;
      position:relative;
      isolation:isolate;
    }

    .ambient {
      position:fixed;
      pointer-events:none;
      z-index:-2;
      border-radius:50%;
      filter:blur(100px);
      opacity:.5;
      animation:ambientFloat 24s ease-in-out infinite alternate;
    }

    .ambient-one {
      width:600px;height:600px;top:-250px;left:-200px;
      background:rgba(0,201,183,.14);
    }

    .ambient-two {
      width:650px;height:650px;right:-250px;top:5%;
      background:rgba(36,113,180,.13);animation-delay:-8s;
    }

    .ambient-three {
      width:450px;height:450px;bottom:-200px;left:35%;
      background:rgba(240,164,75,.06);animation-delay:-12s;
    }

    .background-grid {
      position:fixed;inset:0;z-index:-1;pointer-events:none;
      background-image:
        linear-gradient(rgba(130,170,190,.025) 1px,transparent 1px),
        linear-gradient(90deg,rgba(130,170,190,.025) 1px,transparent 1px);
      background-size:48px 48px;
      mask-image:linear-gradient(to bottom,black,transparent 95%);
    }

    @keyframes ambientFloat {
      0% {transform:translate3d(-20px,-15px,0) scale(1)}
      50% {transform:translate3d(30px,25px,0) scale(1.05)}
      100% {transform:translate3d(10px,-10px,0) scale(1.02)}
    }

    .shell {min-height:100vh;display:flex;position:relative}

    .sidebar {
      width:252px;min-width:252px;min-height:100vh;
      display:flex;flex-direction:column;
      background:rgba(10,18,26,.93);
      border-right:1px solid rgba(140,176,195,.12);
      backdrop-filter:blur(24px);
      padding:25px 17px 16px;
      position:sticky;top:0;height:100vh;z-index:10;
      box-sizing:border-box;
    }

    .brand {
      display:flex;align-items:center;gap:12px;
      padding:3px 10px 27px;
    }

    .brand-symbol {
      width:40px;height:40px;display:flex;
      align-items:center;justify-content:center;
      color:#00c9b7;
      background:linear-gradient(145deg,rgba(0,201,183,.12),rgba(56,189,248,.04));
      border:1px solid rgba(0,201,183,.23);border-radius:9px;
    }

    .brand-symbol svg {width:30px;height:30px}

    .brand-text {display:flex;flex-direction:column;gap:1px}

    .brand-text strong {
      color:#f0f5f8;font-family:'Space Grotesk',sans-serif;
      font-size:21px;letter-spacing:-.8px;
    }

    .brand-text small {
      color:#7890a2;font-size:9px;letter-spacing:1.5px;font-weight:600;
    }

    .workspace-label,.section-label {
      font-size:10px;font-weight:700;letter-spacing:1.6px;
      color:#667d8f;padding:11px 12px;
    }

    .navigation {display:flex;flex-direction:column;gap:5px}

    .navigation a {
      display:flex;align-items:center;gap:12px;
      min-height:43px;padding:10px 12px;
      color:#a8bac8;text-decoration:none;
      font-size:13px;font-weight:500;
      border:1px solid transparent;border-radius:6px;
      transition:all .2s ease;position:relative;
    }

    .nav-icon {
      width:19px;min-width:19px;text-align:center;
      font-size:18px;color:inherit;
    }

    .navigation a:hover {
      color:#e6f3f6;background:rgba(48,76,94,.24);
      border-color:rgba(140,176,195,.09);transform:translateX(2px);
    }

    .navigation a.active {
      color:#62e4d5;
      background:linear-gradient(100deg,rgba(0,201,183,.13),rgba(0,201,183,.035));
      border-color:rgba(0,201,183,.15);
    }

    .navigation a.active::before {
      content:"";position:absolute;left:-18px;top:8px;bottom:8px;width:3px;
      background:#00c9b7;border-radius:0 3px 3px 0;
      box-shadow:0 0 12px rgba(0,201,183,.4);
    }

    .section-label {margin-top:7px}
    .operations-label {margin-top:14px}

    .sidebar-footer {margin-top:auto;padding-top:25px}

    .workspace-card {
      display:flex;align-items:center;gap:10px;
      background:rgba(20,34,46,.68);
      border:1px solid rgba(157,183,202,.12);
      border-radius:8px;padding:11px;
    }

    .workspace-avatar {
      width:34px;height:34px;min-width:34px;
      display:grid;place-items:center;
      color:#6be4d5;font-size:11px;font-weight:700;
      background:rgba(0,201,183,.12);
      border:1px solid rgba(0,201,183,.2);border-radius:7px;
    }

    .workspace-info {display:flex;flex-direction:column;gap:2px;min-width:0}
    .workspace-info strong {color:#e3ebf0;font-size:11px;font-weight:600}
    .workspace-info small {color:#788d9e;font-size:10px}

    .status-indicator {
      width:7px;height:7px;border-radius:50%;
      background:#47d6a3;box-shadow:0 0 8px rgba(71,214,163,.4);
      margin-left:auto;
    }

    .logout-button {
      width:100%;display:flex;align-items:center;gap:10px;
      margin-top:10px;padding:10px 12px;
      color:#9fb2c0;background:rgba(255,255,255,.02);
      border:1px solid rgba(140,176,195,.1);border-radius:7px;
      cursor:pointer;font-family:inherit;font-size:12px;text-align:left;
      transition:.2s;
    }

    .logout-button:hover {
      color:#ffb4b4;background:rgba(255,80,80,.06);
      border-color:rgba(255,80,80,.2);
    }

    .sidebar-version {
      text-align:center;color:#536777;font-size:8px;
      letter-spacing:1.1px;padding-top:17px;
    }

    .sidebar-version span {color:#00c9b7;margin:0 4px}

    .main {min-width:0;flex:1;position:relative}

    .topbar {
      height:72px;display:flex;align-items:center;justify-content:space-between;
      padding:0 32px;box-sizing:border-box;
      background:rgba(12,21,29,.48);
      border-bottom:1px solid rgba(140,176,195,.1);
      backdrop-filter:blur(15px);
    }

    .breadcrumb {display:flex;align-items:center;gap:11px;font-size:12px}
    .breadcrumb>span:first-child {color:#73899b}
    .breadcrumb-divider {color:#435665}
    .breadcrumb strong {color:#cbd8e2;font-weight:500}

    .topbar-right {display:flex;align-items:center;gap:17px}

    .portfolio-status {display:flex;align-items:center;gap:8px;font-size:11px;color:#9eb1c0}

    .status-pulse {
      width:7px;height:7px;background:#47d6a3;border-radius:50%;
      box-shadow:0 0 9px rgba(71,214,163,.45);
    }

    .topbar-divider {width:1px;height:25px;background:rgba(157,183,202,.14)}

    .profile {display:flex;align-items:center;gap:9px}

    .profile-avatar {
      width:35px;height:35px;display:grid;place-items:center;
      color:#69e1d3;font-size:11px;font-weight:700;
      background:rgba(0,201,183,.1);
      border:1px solid rgba(0,201,183,.2);border-radius:8px;
    }

    .profile-details {display:flex;flex-direction:column;gap:1px}
    .profile-details strong {color:#e4edf3;font-size:11px}
    .profile-details small {color:#758b9c;font-size:9px}

    .page-wrapper {
      min-height:calc(100vh - 72px);padding:28px 32px 40px;
      position:relative;z-index:1;box-sizing:border-box;
    }

    @media(max-width:1100px) {
      .sidebar{width:220px;min-width:220px}
      .topbar{padding:0 22px}
      .page-wrapper{padding:24px 22px}
    }

    @media(max-width:800px) {
      .sidebar{width:72px;min-width:72px;padding:20px 9px}
      .brand{justify-content:center;padding:0 0 25px}
      .brand-text,.workspace-label,.section-label,
      .navigation a span:not(.nav-icon),.workspace-info,
      .status-indicator,.sidebar-version,.logout-text {display:none}
      .navigation a{justify-content:center;padding:12px 6px}
      .navigation a.active::before{left:-10px}
      .workspace-card{justify-content:center;padding:7px}
      .logout-button{justify-content:center;padding:10px 6px}
      .topbar{padding:0 16px}
      .page-wrapper{padding:20px 15px}
      .profile-details,.topbar-divider{display:none}
    }

    @media(max-width:480px) {
      .sidebar{width:60px;min-width:60px;padding-left:6px;padding-right:6px}
      .brand-symbol{width:35px;height:35px}
      .topbar{height:60px}
      .breadcrumb{font-size:10px;gap:6px}
      .portfolio-status{font-size:10px}
      .page-wrapper{padding:15px 10px}
    }

    @media(prefers-reduced-motion:reduce) {
      .ambient{animation:none}
      .navigation a{transition:none}
    }
  `]
})
export class AppComponent {

  isLoginPage = false;

  constructor(
    public auth: AuthService,
    private router: Router
  ) {
    this.updateLoginPage();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.updateLoginPage());
  }

  private updateLoginPage(): void {
    this.isLoginPage = this.router.url.startsWith('/login');
  }

  logout(): void {
    this.auth.logout().subscribe({
      next: () => this.finishLogout(),
      error: () => {
        this.auth.clearUser();
        this.finishLogout();
      }
    });
  }

  private finishLogout(): void {
    this.router.navigate(['/login']);
  }
}
