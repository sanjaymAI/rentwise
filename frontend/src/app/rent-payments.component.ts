import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './api.service';

@Component({
  selector: 'app-rent-payments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page finance-page">

      <div class="page-header">
        <div>
          <div class="eyebrow">RENTWISE / FINANCE MODULE</div>
          <h1>Rent Management</h1>
          <p>Invoice generation, rent collections and payment tracking</p>
        </div>

        <div class="header-status">
          <span class="status-dot"></span>
          FINANCE SYSTEM ACTIVE
        </div>
      </div>

      <!-- SUMMARY CARDS -->
      <div class="summary-grid">

        <div class="summary-card">
          <div class="card-label">TOTAL RENT DUE</div>
          <div class="card-value">
            ₹{{ summary?.totalRentDue || 0 | number:'1.0-0' }}
          </div>
          <div class="card-bottom">Monthly rent billing</div>
          <div class="card-icon cyan">₹</div>
        </div>

        <div class="summary-card">
          <div class="card-label">COLLECTED</div>
          <div class="card-value">
            ₹{{ summary?.totalCollected || 0 | number:'1.0-0' }}
          </div>
          <div class="card-bottom">Payments received</div>
          <div class="card-icon green">↗</div>
        </div>

        <div class="summary-card">
          <div class="card-label">OUTSTANDING</div>
          <div class="card-value">
            ₹{{ summary?.outstanding || summary?.totalOutstanding || 0 | number:'1.0-0' }}
          </div>
          <div class="card-bottom">Pending collections</div>
          <div class="card-icon orange">◷</div>
        </div>

        <div class="summary-card">
          <div class="card-label">TOTAL INVOICES</div>
          <div class="card-value">{{ invoices.length }}</div>
          <div class="card-bottom">Invoices in system</div>
          <div class="card-icon blue">▤</div>
        </div>

      </div>

      <!-- MAIN GRID -->
      <div class="main-grid">

        <!-- GENERATE INVOICE -->
        <section class="panel">

          <div class="panel-header">
            <div>
              <div class="eyebrow">AUTOMATION</div>
              <h2>Generate Invoice</h2>
              <p>Create monthly rent invoices for active leases</p>
            </div>
            <div class="panel-symbol">↗</div>
          </div>

          <form (ngSubmit)="generateInvoice()" class="form-grid">

            <div class="form-field full">
              <label>SELECT LEASE</label>
              <select
                [(ngModel)]="invoiceForm.leaseId"
                name="invoiceLease"
                required
              >
                <option value="">Choose a lease</option>

                <option
                  *ngFor="let lease of leases"
                  [value]="lease.id"
                >
                  {{ lease.leaseNumber || ('LEASE-' + lease.id) }}
                  —
                  {{ lease.tenant?.fullName || lease.tenantName || 'Tenant' }}
                  —
                  ₹{{ lease.monthlyRent | number:'1.0-0' }}
                </option>
              </select>
            </div>

            <div class="form-field full">
              <label>BILLING MONTH</label>
              <input
                type="month"
                [(ngModel)]="invoiceForm.billingMonth"
                name="billingMonth"
                required
              />
            </div>

            <div class="form-field full">
              <button
                class="primary-btn"
                type="submit"
                [disabled]="generating"
              >
                <span *ngIf="!generating">＋ GENERATE INVOICE</span>
                <span *ngIf="generating">GENERATING INVOICE...</span>
              </button>
            </div>

          </form>

          <div class="info-box">
            <span>ⓘ</span>
            <div>
              Duplicate invoices for the same lease and billing month
              are not allowed.
            </div>
          </div>

        </section>

        <!-- RECORD PAYMENT -->
        <section class="panel">

          <div class="panel-header">
            <div>
              <div class="eyebrow">COLLECTION</div>
              <h2>Record Payment</h2>
              <p>Record a tenant's rent payment</p>
            </div>
            <div class="panel-symbol green-symbol">₹</div>
          </div>

          <form (ngSubmit)="recordPayment()" class="form-grid">

            <div class="form-field full">
              <label>SELECT INVOICE</label>
              <select
                [(ngModel)]="paymentForm.invoiceId"
                name="paymentInvoice"
                required
              >
                <option value="">Choose invoice</option>

                <option
                  *ngFor="let invoice of invoices"
                  [value]="invoice.id"
                >
                  {{ invoice.invoiceNumber }}
                  — {{ invoice.leaseNumber || ('Lease #' + invoice.leaseId) }}
                  — Balance ₹{{ getBalance(invoice) | number:'1.0-0' }}
                </option>
              </select>
            </div>

            <div class="form-field">
              <label>PAYMENT AMOUNT (₹)</label>
              <input
                type="number"
                [(ngModel)]="paymentForm.amount"
                name="paymentAmount"
                min="1"
                step="0.01"
                placeholder="Enter amount"
                required
              />
            </div>

            <div class="form-field">
              <label>PAYMENT DATE</label>
              <input
                type="date"
                [(ngModel)]="paymentForm.paymentDate"
                name="paymentDate"
                required
              />
            </div>

            <div class="form-field">
              <label>PAYMENT METHOD</label>
              <select
                [(ngModel)]="paymentForm.paymentMethod"
                name="paymentMethod"
                required
              >
                <option value="">Select method</option>
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Card">Card</option>
              </select>
            </div>

            <div class="form-field">
              <label>NOTES</label>
              <input
                type="text"
                [(ngModel)]="paymentForm.notes"
                name="paymentNotes"
                placeholder="Optional payment note"
              />
            </div>

            <div class="form-field full">
              <button
                class="secondary-btn"
                type="submit"
                [disabled]="recording"
              >
                <span *ngIf="!recording">↗ RECORD PAYMENT</span>
                <span *ngIf="recording">RECORDING...</span>
              </button>
            </div>

          </form>

        </section>

      </div>

      <!-- INVOICE LEDGER -->
      <section class="panel ledger-panel">

        <div class="panel-header ledger-header">
          <div>
            <div class="eyebrow">FINANCIAL RECORDS</div>
            <h2>Invoice Ledger</h2>
            <p>All generated rent invoices</p>
          </div>

          <button class="refresh-btn" (click)="loadData()" type="button">
            ↻ REFRESH
          </button>
        </div>

        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>INVOICE</th>
                <th>LEASE</th>
                <th>BILLING MONTH</th>
                <th>ISSUED</th>
                <th>DUE DATE</th>
                <th>AMOUNT</th>
                <th>PAID</th>
                <th>BALANCE</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              <tr *ngFor="let invoice of invoices">
                <td class="invoice-code">
                  {{ invoice.invoiceNumber }}
                </td>

                <td>
                  {{ invoice.leaseNumber || ('Lease #' + invoice.leaseId) }}
                </td>

                <td>
                  {{ invoice.billingMonth | date:'MMM yyyy' }}
                </td>

                <td>
                  {{ invoice.issueDate | date:'dd MMM yyyy' }}
                </td>

                <td>
                  {{ invoice.dueDate | date:'dd MMM yyyy' }}
                </td>

                <td>
                  ₹{{ invoice.amountDue | number:'1.2-2' }}
                </td>

                <td class="paid-value">
                  ₹{{ invoice.amountPaid | number:'1.2-2' }}
                </td>

                <td class="balance-value">
                  ₹{{ getBalance(invoice) | number:'1.2-2' }}
                </td>

                <td>
                  <span
                    class="status-badge"
                    [ngClass]="getStatusClass(invoice.status)"
                  >
                    {{ invoice.status }}
                  </span>
                </td>
              </tr>

              <tr *ngIf="invoices.length === 0">
                <td colspan="9" class="empty-row">
                  No invoices found. Generate your first invoice above.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </section>

      <!-- PAYMENT HISTORY -->
      <section class="panel history-panel">

        <div class="panel-header">
          <div>
            <div class="eyebrow">TRANSACTION LOG</div>
            <h2>Payment History</h2>
            <p>Recent rent payment transactions</p>
          </div>
        </div>

        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>TRANSACTION REF</th>
                <th>INVOICE</th>
                <th>PAYMENT DATE</th>
                <th>METHOD</th>
                <th>AMOUNT</th>
                <th>NOTES</th>
              </tr>
            </thead>

            <tbody>
              <tr *ngFor="let payment of payments">
                <td class="invoice-code">
                  {{ payment.transactionReference }}
                </td>

                <td>
                  {{ payment.invoiceNumber || payment.invoice?.invoiceNumber || '—' }}
                </td>

                <td>
                  {{ payment.paymentDate | date:'dd MMM yyyy' }}
                </td>

                <td>
                  {{ payment.paymentMethod }}
                </td>

                <td class="paid-value">
                  ₹{{ payment.amount | number:'1.2-2' }}
                </td>

                <td>
                  {{ payment.notes || '—' }}
                </td>
              </tr>

              <tr *ngIf="payments.length === 0">
                <td colspan="6" class="empty-row">
                  No payments recorded yet.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </section>

    </div>
  `,

  styles: [`
    :host {
      display: block;
      min-height: 100%;
      color: #dce9f4;
    }

    .page {
      padding: 26px;
      color: #dce9f4;
      background:
        radial-gradient(circle at 90% 0%, rgba(0, 193, 220, .08), transparent 30%),
        #0b1420;
      min-height: 100%;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      margin-bottom: 25px;
    }

    .eyebrow {
      color: #28c6e8;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 2px;
      margin-bottom: 9px;
    }

    h1 {
      margin: 0;
      font-size: 29px;
      font-weight: 800;
      letter-spacing: -.5px;
      color: #f1f7fc;
    }

    h2 {
      margin: 0;
      font-size: 19px;
      font-weight: 750;
      color: #eaf4fb;
    }

    p {
      color: #8da4b8;
      font-size: 12px;
      margin: 7px 0 0;
    }

    .header-status {
      border: 1px solid rgba(39, 198, 232, .2);
      background: rgba(14, 184, 220, .07);
      padding: 10px 14px;
      border-radius: 6px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1px;
      color: #67d8ef;
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .status-dot {
      width: 7px;
      height: 7px;
      background: #26d8b0;
      border-radius: 50%;
      box-shadow: 0 0 10px #26d8b0;
    }

    .summary-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin-bottom: 22px;
    }

    .summary-card {
      position: relative;
      background: #142333;
      border: 1px solid #243b50;
      border-radius: 10px;
      padding: 21px;
      min-height: 125px;
      overflow: hidden;
    }

    .card-label {
      color: #8fa7ba;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1.3px;
    }

    .card-value {
      color: #f1f7fc;
      font-size: 25px;
      font-weight: 800;
      margin-top: 17px;
    }

    .card-bottom {
      font-size: 11px;
      color: #7d94a8;
      margin-top: 8px;
    }

    .card-icon {
      position: absolute;
      top: 17px;
      right: 17px;
      width: 35px;
      height: 35px;
      border-radius: 8px;
      display: grid;
      place-items: center;
      font-size: 17px;
      font-weight: 800;
    }

    .cyan {
      color: #27c9e9;
      background: rgba(39, 201, 233, .1);
    }

    .green {
      color: #39d7a4;
      background: rgba(57, 215, 164, .1);
    }

    .orange {
      color: #ffb45e;
      background: rgba(255, 180, 94, .1);
    }

    .blue {
      color: #5cbcff;
      background: rgba(92, 188, 255, .1);
    }

    .main-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      margin-bottom: 20px;
    }

    .panel {
      background: #142333;
      border: 1px solid #263e53;
      border-radius: 10px;
      padding: 22px;
      margin-bottom: 20px;
      min-width: 0;
    }

    .main-grid .panel {
      margin-bottom: 0;
    }

    .panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 15px;
      margin-bottom: 22px;
    }

    .panel-symbol {
      width: 42px;
      height: 42px;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      border-radius: 9px;
      color: #29c6e6;
      background: rgba(41, 198, 230, .1);
      font-size: 21px;
    }

    .green-symbol {
      color: #36d8a6;
      background: rgba(54, 216, 166, .1);
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 15px;
    }

    .form-field {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .form-field.full {
      grid-column: 1 / -1;
    }

    label {
      font-size: 10px;
      color: #92aabd;
      font-weight: 800;
      letter-spacing: 1px;
    }

    input,
    select {
      box-sizing: border-box;
      width: 100%;
      height: 43px;
      padding: 0 12px;
      border: 1px solid #314b61;
      border-radius: 6px;
      background: #0e1a28;
      color: #e5f0f8;
      outline: none;
      font-size: 12px;
      transition: border-color .2s, box-shadow .2s;
    }

    input:focus,
    select:focus {
      border-color: #21c4e5;
      box-shadow: 0 0 0 2px rgba(33, 196, 229, .12);
    }

    select option {
      background: #142333;
      color: #e5f0f8;
    }

    .primary-btn,
    .secondary-btn {
      height: 45px;
      border: none;
      border-radius: 6px;
      font-weight: 800;
      letter-spacing: 1px;
      font-size: 11px;
      cursor: pointer;
      transition: .2s ease;
    }

    .primary-btn {
      color: #071520;
      background: linear-gradient(90deg, #20c7e6, #43d5c5);
    }

    .primary-btn:hover:not(:disabled) {
      box-shadow: 0 0 18px rgba(32, 199, 230, .24);
      transform: translateY(-1px);
    }

    .secondary-btn {
      color: #061a16;
      background: linear-gradient(90deg, #29d6a4, #4bd7c1);
    }

    .secondary-btn:hover:not(:disabled) {
      box-shadow: 0 0 18px rgba(41, 214, 164, .2);
      transform: translateY(-1px);
    }

    button:disabled {
      opacity: .55;
      cursor: not-allowed;
      transform: none;
    }

    .info-box {
      display: flex;
      gap: 10px;
      padding: 12px;
      margin-top: 17px;
      border: 1px solid rgba(38, 198, 230, .16);
      background: rgba(38, 198, 230, .04);
      border-radius: 6px;
      color: #89a7bb;
      font-size: 11px;
      line-height: 1.6;
    }

    .info-box span {
      color: #26c8e7;
    }

    .ledger-panel,
    .history-panel {
      overflow: hidden;
    }

    .ledger-header {
      margin-bottom: 17px;
    }

    .refresh-btn {
      background: #102a3c;
      border: 1px solid #2c536a;
      color: #5ccdeb;
      padding: 10px 14px;
      border-radius: 6px;
      font-size: 10px;
      font-weight: 800;
      cursor: pointer;
      letter-spacing: 1px;
    }

    .refresh-btn:hover {
      background: #16364c;
    }

    .table-wrapper {
      width: 100%;
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 850px;
    }

    th {
      text-align: left;
      white-space: nowrap;
      color: #7f9bb0;
      background: #102031;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 1px;
      padding: 13px 12px;
      border-bottom: 1px solid #294256;
    }

    td {
      padding: 14px 12px;
      font-size: 11px;
      color: #b7cbd9;
      border-bottom: 1px solid rgba(42, 65, 84, .65);
      white-space: nowrap;
    }

    tbody tr {
      transition: background .2s;
    }

    tbody tr:hover {
      background: rgba(35, 192, 224, .035);
    }

    .invoice-code {
      color: #42c8e6;
      font-weight: 750;
    }

    .paid-value {
      color: #3bd5a5;
      font-weight: 700;
    }

    .balance-value {
      color: #ffbb67;
      font-weight: 700;
    }

    .status-badge {
      display: inline-block;
      padding: 5px 9px;
      border-radius: 4px;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: .4px;
    }

    .status-paid {
      color: #3cdbac;
      background: rgba(60, 219, 172, .1);
    }

    .status-partial {
      color: #ffbc68;
      background: rgba(255, 188, 104, .1);
    }

    .status-unpaid {
      color: #ff8b83;
      background: rgba(255, 139, 131, .1);
    }

    .status-overdue {
      color: #ff7474;
      background: rgba(255, 116, 116, .12);
    }

    .empty-row {
      text-align: center;
      color: #7992a6;
      padding: 30px;
    }

    @media (max-width: 1100px) {
      .summary-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 850px) {
      .main-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 600px) {
      .page {
        padding: 14px;
      }

      .page-header {
        align-items: flex-start;
        flex-direction: column;
      }

      .summary-grid {
        grid-template-columns: 1fr;
      }

      .panel {
        padding: 16px;
      }

      .form-grid {
        grid-template-columns: 1fr;
      }

      .form-field.full {
        grid-column: auto;
      }
    }
  `]
})
export class RentPaymentsComponent implements OnInit {

  invoices: any[] = [];
  payments: any[] = [];
  leases: any[] = [];
  summary: any = {};

  generating = false;
  recording = false;

  invoiceForm: any = {
    leaseId: '',
    billingMonth: this.getCurrentMonth()
  };

  paymentForm: any = {
    invoiceId: '',
    amount: '',
    paymentDate: this.getToday(),
    paymentMethod: '',
    notes: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadData();
  }

  // ==========================================
  // LOAD DATA
  // ==========================================

  loadData(): void {
    this.api.invoices().subscribe({
      next: (data: any) => {
        this.invoices = Array.isArray(data) ? data : [];
      },
      error: (err: any) => {
        console.error('Failed to load invoices:', err);
      }
    });

    this.api.payments().subscribe({
      next: (data: any) => {
        this.payments = Array.isArray(data) ? data : [];
      },
      error: (err: any) => {
        console.error('Failed to load payments:', err);
      }
    });

    this.api.leases().subscribe({
      next: (data: any) => {
        this.leases = Array.isArray(data) ? data : [];
      },
      error: (err: any) => {
        console.error('Failed to load leases:', err);
      }
    });

    this.api.rentSummary().subscribe({
      next: (data: any) => {
        this.summary = data || {};
      },
      error: (err: any) => {
        console.error('Failed to load rent summary:', err);
      }
    });
  }

  // ==========================================
  // GENERATE INVOICE
  // ==========================================

  generateInvoice(): void {

    if (!this.invoiceForm.leaseId || !this.invoiceForm.billingMonth) {
      alert('Please select a lease and billing month.');
      return;
    }

    const selectedLease = this.leases.find(
      (lease: any) => Number(lease.id) === Number(this.invoiceForm.leaseId)
    );

    if (!selectedLease) {
      alert('Selected lease could not be found. Refresh the page and try again.');
      return;
    }

    // HTML month input gives YYYY-MM.
    // Backend expects billingMonth as LocalDate: YYYY-MM-01.
    const billingMonth = `${this.invoiceForm.billingMonth}-01`;

    const request = {
      leaseId: Number(this.invoiceForm.leaseId),
      billingMonth: billingMonth
    };

    console.log('Generating invoice request:', request);

    this.generating = true;

    this.api.generateInvoice(request).subscribe({

      next: (response: any) => {
        console.log('Invoice generation response:', response);

        this.generating = false;

        alert('Invoice generated successfully!');

        this.invoiceForm.leaseId = '';

        // Refresh the invoice table and summary.
        this.loadData();
      },

      error: (err: any) => {
        console.error('Invoice generation failed:', err);
        console.error('HTTP status:', err.status);
        console.error('Backend error body:', err.error);

        this.generating = false;

        let errorMessage = 'Unable to generate invoice.';

        if (err.error?.message) {
          errorMessage = err.error.message;
        } else if (err.error?.error) {
          errorMessage = err.error.error;
        } else if (typeof err.error === 'string' && err.error.length > 0) {
          errorMessage = err.error;
        } else if (err.status === 0) {
          errorMessage =
            'Cannot connect to the backend server. Make sure Spring Boot is running.';
        } else if (err.status === 400) {
          errorMessage =
            'Invalid invoice request. Check the lease and billing month.';
        } else if (err.status === 404) {
          errorMessage =
            'Invoice API endpoint not found. Check the backend controller.';
        } else if (err.status === 409) {
          errorMessage =
            'An invoice already exists for this lease and billing month.';
        } else if (err.status >= 500) {
          errorMessage =
            'Server error while generating invoice. Check the Spring Boot terminal.';
        }

        alert(errorMessage);
      }
    });
  }

  // ==========================================
  // RECORD PAYMENT
  // ==========================================

  recordPayment(): void {

    if (
      !this.paymentForm.invoiceId ||
      !this.paymentForm.amount ||
      !this.paymentForm.paymentDate ||
      !this.paymentForm.paymentMethod
    ) {
      alert('Please fill all required payment fields.');
      return;
    }

    const invoice = this.invoices.find(
      (item: any) => Number(item.id) === Number(this.paymentForm.invoiceId)
    );

    if (!invoice) {
      alert('Selected invoice could not be found.');
      return;
    }

    const amount = Number(this.paymentForm.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      alert('Payment amount must be greater than zero.');
      return;
    }

    const balance = this.getBalance(invoice);

    if (amount > balance) {
      alert(
        'Payment exceeds the outstanding invoice balance of ₹' +
        balance.toFixed(2)
      );
      return;
    }

    const request = {
      invoiceId: Number(this.paymentForm.invoiceId),
      amount: amount,
      paymentDate: this.paymentForm.paymentDate,
      paymentMethod: this.paymentForm.paymentMethod,
      notes: this.paymentForm.notes
    };

    this.recording = true;

    this.api.recordPayment(request).subscribe({

      next: (response: any) => {
        console.log('Payment recorded:', response);

        this.recording = false;

        alert('Payment recorded successfully!');

        this.paymentForm = {
          invoiceId: '',
          amount: '',
          paymentDate: this.getToday(),
          paymentMethod: '',
          notes: ''
        };

        this.loadData();
      },

      error: (err: any) => {
        console.error('Payment recording failed:', err);

        this.recording = false;

        const message =
          err.error?.message ||
          err.error?.error ||
          'Unable to record payment.';

        alert(message);
      }
    });
  }

  // ==========================================
  // HELPERS
  // ==========================================

  getBalance(invoice: any): number {
    const amountDue = Number(invoice?.amountDue || 0);
    const amountPaid = Number(invoice?.amountPaid || 0);

    return Math.max(0, amountDue - amountPaid);
  }

  getStatusClass(status: string): string {
    const value = (status || '').toUpperCase();

    switch (value) {
      case 'PAID':
        return 'status-paid';

      case 'PARTIAL':
      case 'PARTIALLY_PAID':
        return 'status-partial';

      case 'OVERDUE':
        return 'status-overdue';

      default:
        return 'status-unpaid';
    }
  }

  getToday(): string {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  getCurrentMonth(): string {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');

    return `${year}-${month}`;
  }
}