
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'rw-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-page">

      <div class="ambient ambient-one"></div>
      <div class="ambient ambient-two"></div>
      <div class="background-grid"></div>

      <div class="login-card">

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

        <div class="welcome">
          <div class="eyebrow">SECURE WORKSPACE ACCESS</div>
          <h1>Welcome <span>back.</span></h1>
          <p>Sign in to access your property management workspace.</p>
        </div>

        <form (ngSubmit)="submitLogin()">

          <div class="form-group">
            <label>USERNAME OR EMAIL</label>
            <input
              type="text"
              [(ngModel)]="username"
              name="username"
              placeholder="Enter username or email"
              autocomplete="username"
              required
            />
          </div>

          <div class="form-group">
            <label>PASSWORD</label>

            <div class="password-box">
              <input
                [type]="showPassword ? 'text' : 'password'"
                [(ngModel)]="password"
                name="password"
                placeholder="Enter your password"
                autocomplete="current-password"
                required
              />

              <button
                type="button"
                class="show-password"
                (click)="showPassword = !showPassword">
                {{ showPassword ? 'HIDE' : 'SHOW' }}
              </button>
            </div>
          </div>

          <div class="error-message" *ngIf="errorMessage">
            <span>!</span>
            {{ errorMessage }}
          </div>

          <button class="login-button" type="submit" [disabled]="loading">
            <span *ngIf="!loading">SIGN IN TO RENTWISE</span>
            <span *ngIf="loading">AUTHENTICATING...</span>
            <span class="arrow" *ngIf="!loading">→</span>
          </button>

        </form>

        <div class="security-note">
          <span class="security-dot"></span>
          Protected session · Secure authentication
        </div>

        <div class="login-footer">
          RENTWISE <span>•</span> PROPERTY MANAGEMENT SYSTEM
        </div>

      </div>
    </div>
  `,

  styles: [`
    :host {
      display:block;
      min-height:100vh;
      font-family:'DM Sans',sans-serif;
      color:#e7edf3;
    }

    .login-page {
      min-height:100vh;
      display:flex;
      justify-content:center;
      align-items:center;
      padding:25px;
      position:relative;
      overflow:hidden;
      background:#09121b;
    }

    .ambient {
      position:fixed;
      pointer-events:none;
      border-radius:50%;
      filter:blur(100px);
      opacity:.45;
    }

    .ambient-one {
      width:600px;
      height:600px;
      background:rgba(0,201,183,.15);
      top:-250px;
      left:-200px;
    }

    .ambient-two {
      width:600px;
      height:600px;
      background:rgba(36,113,180,.14);
      bottom:-300px;
      right:-200px;
    }

    .background-grid {
      position:fixed;
      inset:0;
      pointer-events:none;
      background-image:
        linear-gradient(rgba(130,170,190,.025) 1px,transparent 1px),
        linear-gradient(90deg,rgba(130,170,190,.025) 1px,transparent 1px);
      background-size:48px 48px;
    }

    .login-card {
      width:100%;
      max-width:440px;
      padding:38px;
      background:rgba(13,24,34,.88);
      border:1px solid rgba(140,176,195,.15);
      border-radius:16px;
      backdrop-filter:blur(24px);
      box-shadow:0 30px 100px rgba(0,0,0,.35);
      position:relative;
      z-index:1;
      animation:appear .5s ease;
    }

    @keyframes appear {
      from {opacity:0;transform:translateY(15px)}
      to {opacity:1;transform:translateY(0)}
    }

    .brand {
      display:flex;
      align-items:center;
      gap:12px;
      margin-bottom:40px;
    }

    .brand-symbol {
      width:42px;
      height:42px;
      display:grid;
      place-items:center;
      color:#00c9b7;
      background:rgba(0,201,183,.1);
      border:1px solid rgba(0,201,183,.24);
      border-radius:10px;
    }

    .brand-symbol svg {width:30px;height:30px}

    .brand-text {
      display:flex;
      flex-direction:column;
    }

    .brand-text strong {
      font-family:'Space Grotesk',sans-serif;
      font-size:22px;
      letter-spacing:-.8px;
    }

    .brand-text small {
      color:#7890a2;
      font-size:9px;
      letter-spacing:1.5px;
    }

    .eyebrow {
      font-size:10px;
      color:#00c9b7;
      letter-spacing:1.8px;
      font-weight:700;
      margin-bottom:13px;
    }

    .welcome h1 {
      font-family:'Space Grotesk',sans-serif;
      font-size:34px;
      letter-spacing:-1.5px;
      margin:0 0 10px;
    }

    .welcome h1 span {color:#00c9b7}

    .welcome p {
      color:#8296a6;
      font-size:13px;
      line-height:1.6;
      margin:0 0 30px;
    }

    .form-group {margin-bottom:20px}

    label {
      display:block;
      color:#8fa5b5;
      font-size:10px;
      letter-spacing:1.3px;
      font-weight:700;
      margin-bottom:9px;
    }

    input {
      width:100%;
      box-sizing:border-box;
      height:48px;
      padding:0 14px;
      color:#e7edf3;
      background:rgba(5,13,20,.65);
      border:1px solid rgba(140,176,195,.16);
      border-radius:8px;
      outline:none;
      font-family:inherit;
      font-size:13px;
      transition:.2s;
    }

    input::placeholder {color:#526879}

    input:focus {
      border-color:rgba(0,201,183,.55);
      box-shadow:0 0 0 3px rgba(0,201,183,.08);
    }

    .password-box {position:relative}

    .password-box input {padding-right:65px}

    .show-password {
      position:absolute;
      right:12px;
      top:50%;
      transform:translateY(-50%);
      background:none;
      border:none;
      color:#00c9b7;
      font-size:10px;
      font-weight:700;
      cursor:pointer;
    }

    .error-message {
      display:flex;
      align-items:center;
      gap:9px;
      padding:11px;
      margin-bottom:18px;
      color:#ff9d9d;
      background:rgba(255,75,75,.07);
      border:1px solid rgba(255,75,75,.2);
      border-radius:7px;
      font-size:12px;
    }

    .error-message span {
      width:17px;
      height:17px;
      display:grid;
      place-items:center;
      border:1px solid rgba(255,100,100,.5);
      border-radius:50%;
      font-weight:700;
    }

    .login-button {
      width:100%;
      height:49px;
      display:flex;
      justify-content:center;
      align-items:center;
      gap:12px;
      color:#061715;
      background:linear-gradient(100deg,#00c9b7,#52dfc9);
      border:none;
      border-radius:8px;
      font-size:11px;
      letter-spacing:1px;
      font-weight:800;
      cursor:pointer;
      transition:.2s;
    }

    .login-button:hover:not(:disabled) {
      transform:translateY(-2px);
      box-shadow:0 10px 30px rgba(0,201,183,.2);
    }

    .login-button:disabled {
      opacity:.65;
      cursor:wait;
    }

    .arrow {font-size:18px}

    .security-note {
      display:flex;
      justify-content:center;
      align-items:center;
      gap:8px;
      color:#6e8798;
      font-size:10px;
      margin-top:23px;
    }

    .security-dot {
      width:6px;
      height:6px;
      background:#47d6a3;
      border-radius:50%;
      box-shadow:0 0 7px rgba(71,214,163,.4);
    }

    .login-footer {
      text-align:center;
      color:#526777;
      font-size:8px;
      letter-spacing:1.3px;
      margin-top:28px;
    }

    .login-footer span {color:#00c9b7;margin:0 4px}

    @media(max-width:480px) {
      .login-card {padding:27px 22px}
      .welcome h1 {font-size:29px}
    }
  `]
})
export class LoginComponent {

  username = '';
  password = '';
  showPassword = false;
  loading = false;
  errorMessage = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  submitLogin(): void {

    if (!this.username.trim() || !this.password) {
      this.errorMessage = 'Enter both username and password.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.auth.login(this.username.trim(), this.password).subscribe({
      next: user => {
        this.loading = false;

        const returnUrl = this.route.snapshot.queryParams['returnUrl'];

        if (returnUrl && returnUrl !== '/login') {
          this.router.navigateByUrl(returnUrl);
        } else if (user.role === 'ADMIN') {
          this.router.navigate(['/']);
        } else {
          this.router.navigate(['/tenant']);
        }
      },

      error: () => {
        this.loading = false;
        this.errorMessage = 'Invalid username/email or password.';
      }
    });
  }
}
