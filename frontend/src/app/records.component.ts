
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from './api.service';
import { Property, Unit, Tenant, Lease, MaintenanceRequest } from './models';

@Component({
  selector: 'rw-records',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page records-page">
      <div class="page-title-row">
        <div>
          <div class="eyebrow">PORTFOLIO MANAGEMENT</div>
          <h1>{{ title }}</h1>
          <p class="subhead">{{ subtitle }}</p>
        </div>

        <button class="button primary" (click)="openNew()">
          ＋ Add {{ singular }}
        </button>
      </div>

      <div class="panel record-panel">
        <div class="list-toolbar">
          <div class="search">
            <span>⌕</span>
            <input
              [(ngModel)]="search"
              (ngModelChange)="filter()"
              placeholder="Search records..."
            />
          </div>

          <span class="record-count">{{ filtered.length }} records</span>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th *ngFor="let h of headers">{{ h }}</th>
                <th class="action-col">Actions</th>
              </tr>
            </thead>

            <tbody>
              <tr *ngFor="let row of filtered">
                <td *ngFor="let k of keys">
                  <ng-container [ngSwitch]="k">
                    <span
                      *ngSwitchCase="'unitStatus'"
                      class="badge"
                      [class.green]="row[k] === 'Vacant'"
                      [class.darkbadge]="row[k] === 'Occupied'"
                    >
                      {{ row[k] }}
                    </span>

                    <span *ngSwitchCase="'leaseStatus'" class="badge green">
                      {{ row[k] }}
                    </span>

                    <span
                      *ngSwitchCase="'status'"
                      class="badge"
                      [class.green]="row[k] === 'Resolved'"
                      [class.amber]="row[k] !== 'Resolved'"
                    >
                      {{ row[k] }}
                    </span>

                    <span *ngSwitchDefault>
                      {{ display(row, k) }}
                    </span>
                  </ng-container>
                </td>

                <td class="actions">
                  <button class="icon-btn" title="Edit" (click)="edit(row)">
                    ✎
                  </button>

                  <button
                    class="icon-btn danger"
                    title="Delete"
                    (click)="remove(row)"
                  >
                    ⌫
                  </button>
                </td>
              </tr>

              <tr *ngIf="filtered.length === 0">
                <td [attr.colspan]="keys.length + 1" class="empty">
                  No records found. Add your first
                  {{ singular.toLowerCase() }}.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ADD / EDIT MODAL -->
      <div class="modal-backdrop" *ngIf="showForm" (click)="close()">
        <div class="modal" (click)="$event.stopPropagation()">
          <div class="modal-head">
            <div>
              <div class="eyebrow">
                {{ editing ? 'UPDATE RECORD' : 'NEW RECORD' }}
              </div>

              <h2>{{ editing ? 'Edit' : 'Create' }} {{ singular }}</h2>
            </div>

            <button class="icon-btn close-btn" type="button" (click)="close()">
              ×
            </button>
          </div>

          <form (ngSubmit)="save()">
            <div class="form-grid">
              <div
                class="field"
                *ngFor="let f of fields"
                [class.full]="f.full"
              >
                <label>
                  {{ f.label }}
                  <span *ngIf="f.required">*</span>
                </label>

                <ng-container [ngSwitch]="f.type">
                  <select
                    *ngSwitchCase="'select'"
                    [(ngModel)]="form[f.key]"
                    [name]="f.key"
                    [required]="f.required"
                  >
                    <option value="">Choose…</option>
                    <option *ngFor="let o of f.options" [value]="o.value">
                      {{ o.label }}
                    </option>
                  </select>

                  <textarea
                    *ngSwitchCase="'textarea'"
                    [(ngModel)]="form[f.key]"
                    [name]="f.key"
                    rows="3"
                    [required]="f.required"
                  ></textarea>

                  <input
                    *ngSwitchDefault
                    [type]="f.type"
                    [(ngModel)]="form[f.key]"
                    [name]="f.key"
                    [required]="f.required"
                    [min]="f.min"
                    [step]="f.step"
                  />
                </ng-container>
              </div>
            </div>

            <div class="form-error" *ngIf="error">{{ error }}</div>

            <div class="modal-actions">
              <button
                type="button"
                class="button ghost-dark"
                (click)="close()"
              >
                Cancel
              </button>

              <button
                type="submit"
                class="button primary"
                [disabled]="saving"
              >
                {{ saving ? 'Saving…' : 'Save record' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- TOAST -->
      <div class="toast" *ngIf="toast">
        {{ toast }}
      </div>
    </section>
  `,

  styles: [`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
    }

    .records-page {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    .page-title-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 20px;
      margin-bottom: 24px;
    }

    .page-title-row h1 {
      margin: 8px 0;
    }

    .page-title-row .subhead {
      margin: 0;
      color: #a4b3c2;
    }

    .records-page button {
      font-family: inherit;
      cursor: pointer;
    }

    .records-page .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: 9px;
      font-weight: 600;
      transition: .2s ease;
    }

    .records-page .button.primary {
      background: #00c9b7;
      color: #07171b;
      border: 1px solid #00c9b7;
    }

    .records-page .button.primary:hover {
      background: #36ddce;
      transform: translateY(-1px);
    }

    .records-page .button.primary:disabled {
      opacity: .6;
      cursor: not-allowed;
      transform: none;
    }

    .records-page .button.ghost-dark {
      background: #172733;
      color: #e7edf3;
      border: 1px solid #344957;
    }

    .records-page .button.ghost-dark:hover {
      background: #243b49;
    }

    .records-page .record-panel {
      width: 100%;
      min-width: 0;
      overflow: hidden;
      box-sizing: border-box;
      background: #12212c;
      border: 1px solid rgba(0, 201, 183, .25);
      border-radius: 16px;
    }

    .records-page .list-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      padding: 18px 20px;
      box-sizing: border-box;
    }

    .records-page .search {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 300px;
      max-width: 100%;
      padding: 0 12px;
      background: #0b1720;
      border: 1px solid #2b4352;
      border-radius: 10px;
      box-sizing: border-box;
    }

    .records-page .search span {
      color: #8fa6b6;
      flex-shrink: 0;
    }

    .records-page .search input {
      width: 100%;
      min-width: 0;
      height: 40px;
      padding: 0;
      border: none;
      outline: none;
      background: transparent;
      color: #e7edf3;
      font-family: inherit;
      box-sizing: border-box;
    }

    .records-page .search input::placeholder {
      color: #718596;
    }

    .records-page .record-count {
      color: #a4b3c2;
      white-space: nowrap;
      font-size: 14px;
    }

    .records-page .table-wrap {
      display: block;
      width: 100%;
      max-width: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      box-sizing: border-box;
    }

    .records-page .table-wrap table {
      width: 100%;
      min-width: 780px;
      table-layout: auto;
      border-collapse: collapse;
      border-spacing: 0;
      margin: 0;
    }

    .records-page table thead {
      background: #182b38;
    }

    .records-page table thead th {
      padding: 15px 12px;
      text-align: center;
      vertical-align: middle;
      color: #a4b3c2;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1px;
      white-space: nowrap;
      border-bottom: 1px solid #2b4352;
    }

    .records-page table tbody tr {
      border-bottom: 1px solid rgba(144, 170, 190, .12);
    }

    .records-page table tbody tr:hover {
      background: rgba(56, 189, 248, .04);
    }

    .records-page table tbody td {
      padding: 15px 12px;
      text-align: center;
      vertical-align: middle;
      color: #e0e8ef;
      white-space: nowrap;
    }

    .records-page th.action-col {
      min-width: 115px;
      text-align: center;
    }

    .records-page td.actions {
      display: table-cell;
      text-align: center;
      vertical-align: middle;
      white-space: nowrap;
      overflow: visible;
    }

    .records-page .icon-btn {
      width: 34px;
      height: 34px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin: 0 4px;
      vertical-align: middle;
      background: #172733;
      color: #e7edf3;
      border: 1px solid #344957;
      border-radius: 8px;
      transition: .2s ease;
    }

    .records-page .icon-btn:hover {
      background: #263e4c;
    }

    .records-page .icon-btn.danger {
      color: #ff9292;
    }

    .records-page td.empty {
      padding: 32px 15px;
      text-align: center;
      white-space: normal;
      color: #8fa6b6;
    }

    .records-page .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 5px 10px;
      background: #263642;
      color: #c8d5df;
      border-radius: 7px;
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }

    .records-page .badge.green {
      background: rgba(0, 201, 183, .12);
      color: #41ddcc;
      border: 1px solid rgba(0, 201, 183, .2);
    }

    .records-page .badge.darkbadge {
      background: rgba(56, 189, 248, .1);
      color: #62c9f5;
    }

    .records-page .badge.amber {
      background: rgba(240, 164, 75, .12);
      color: #f0b66b;
    }

    .records-page .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      box-sizing: border-box;
      overflow-y: auto;
      background: rgba(2, 8, 14, .78);
      backdrop-filter: blur(8px);
    }

    .records-page .modal {
      position: relative;
      width: 100%;
      max-width: 650px;
      max-height: calc(100vh - 48px);
      overflow-y: auto;
      padding: 26px;
      box-sizing: border-box;
      background: #12212c;
      border: 1px solid rgba(0, 201, 183, .35);
      border-radius: 18px;
      box-shadow: 0 25px 80px rgba(0, 0, 0, .55);
      animation: recordModalIn .22s ease-out;
    }

    @keyframes recordModalIn {
      from {
        opacity: 0;
        transform: translateY(12px) scale(.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .records-page .modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 24px;
    }

    .records-page .modal-head h2 {
      margin: 8px 0 0;
      color: #e7edf3;
      font-size: 25px;
    }

    .records-page .close-btn {
      flex-shrink: 0;
      font-size: 21px;
    }

    .records-page .form-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      width: 100%;
    }

    .records-page .field {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }

    .records-page .field.full {
      grid-column: 1 / -1;
    }

    .records-page .field label {
      color: #aebdca;
      font-size: 13px;
      font-weight: 600;
    }

    .records-page .field label span {
      color: #00c9b7;
    }

    .records-page .field input,
    .records-page .field select,
    .records-page .field textarea {
      width: 100%;
      min-width: 0;
      padding: 11px 12px;
      box-sizing: border-box;
      background: #0b1720;
      color: #e7edf3;
      border: 1px solid #304653;
      border-radius: 9px;
      outline: none;
      font-family: inherit;
      font-size: 14px;
      transition: border-color .2s, box-shadow .2s;
    }

    .records-page .field input:focus,
    .records-page .field select:focus,
    .records-page .field textarea:focus {
      border-color: #00c9b7;
      box-shadow: 0 0 0 3px rgba(0, 201, 183, .1);
    }

    .records-page .field select {
      cursor: pointer;
    }

    .records-page .field select option {
      background: #12212c;
      color: #e7edf3;
    }

    .records-page .field textarea {
      min-height: 90px;
      resize: vertical;
    }

    .records-page .modal-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 26px;
      padding-top: 18px;
      border-top: 1px solid rgba(144, 170, 190, .15);
    }

    .records-page .form-error {
      margin-top: 16px;
      padding: 12px;
      background: rgba(255, 90, 90, .08);
      border: 1px solid rgba(255, 90, 90, .25);
      border-radius: 9px;
      color: #ff9999;
    }

    .records-page .toast {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 10000;
      padding: 14px 20px;
      background: #142a35;
      border: 1px solid #00c9b7;
      border-radius: 10px;
      color: #e7edf3;
      box-shadow: 0 10px 35px rgba(0, 0, 0, .35);
    }

    @media (max-width: 650px) {
      .records-page .page-title-row {
        align-items: flex-start;
      }

      .records-page .page-title-row .button {
        width: 100%;
      }

      .records-page .list-toolbar {
        padding: 14px;
      }

      .records-page .search {
        width: 100%;
      }

      .records-page .modal-backdrop {
        padding: 12px;
      }

      .records-page .modal {
        max-height: calc(100vh - 24px);
        padding: 20px;
      }

      .records-page .form-grid {
        grid-template-columns: 1fr;
      }

      .records-page .field.full {
        grid-column: auto;
      }

      .records-page .modal-actions {
        flex-direction: column-reverse;
      }

      .records-page .modal-actions button {
        width: 100%;
      }
    }
  `]
})
export class RecordsComponent implements OnInit {

  kind = 'properties';
  title = '';
  subtitle = '';
  singular = '';

  headers: string[] = [];
  keys: string[] = [];

  rows: any[] = [];
  search = '';

  showForm = false;
  editing = false;
  saving = false;

  error = '';
  toast = '';

  form: any = {};
  fields: any[] = [];

  properties: Property[] = [];
  units: Unit[] = [];
  tenants: Tenant[] = [];

  filtered: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private api: ApiService
  ) {}

  ngOnInit() {
    this.kind = this.route.snapshot.data['kind'];
    this.setup();
    this.load();
  }

  setup() {
    const cfg: any = {
      properties: {
        title: 'Properties',
        singular: 'Property',
        subtitle: 'Manage your buildings, locations and property details.',
        headers: [
          'Code',
          'Name',
          'Type',
          'City',
          'Manager',
          'Active'
        ],
        keys: [
          'propertyCode',
          'propertyName',
          'propertyType',
          'city',
          'managerName',
          'active'
        ],
        fields: [
          ['propertyCode', 'Property code', 'text', true],
          ['propertyName', 'Property name', 'text', true],
          ['propertyType', 'Type', 'select', true,
            ['Apartment', 'Residential', 'Commercial', 'Mixed-use', 'Villa']
          ],
          ['address', 'Address', 'text', true],
          ['city', 'City', 'text', true],
          ['managerName', 'Manager name', 'text', true],
          ['active', 'Active', 'select', true, ['true', 'false']]
        ]
      },

      units: {
        title: 'Rental units',
        singular: 'Unit',
        subtitle: 'Track apartment and rental unit availability, size and price.',
        headers: [
          'Unit',
          'Property',
          'Floor',
          'Bedrooms',
          'Monthly rent',
          'Status'
        ],
        keys: [
          'unitNumber',
          'propertyName',
          'floor',
          'bedrooms',
          'monthlyRent',
          'unitStatus'
        ],
        fields: [
          ['propertyId', 'Property', 'select', true, 'properties'],
          ['unitNumber', 'Unit number', 'text', true],
          ['floor', 'Floor', 'number', false],
          ['bedrooms', 'Bedrooms', 'number', true],
          ['monthlyRent', 'Monthly rent (₹)', 'number', true],
          ['unitStatus', 'Status', 'select', true,
            ['Vacant', 'Occupied', 'Maintenance']
          ]
        ]
      },

      tenants: {
        title: 'Tenant directory',
        singular: 'Tenant',
        subtitle: 'Contact details and tenant identity records.',
        headers: [
          'Code',
          'Full name',
          'Phone',
          'Email',
          'Address'
        ],
        keys: [
          'tenantCode',
          'fullName',
          'phone',
          'email',
          'currentAddress'
        ],
        fields: [
          ['tenantCode', 'Tenant code', 'text', true],
          ['fullName', 'Full name', 'text', true],
          ['phone', 'Phone', 'tel', true],
          ['email', 'Email', 'email', true],
          ['currentAddress', 'Current address', 'text', true]
        ]
      },

      leases: {
        title: 'Lease agreements',
        singular: 'Lease',
        subtitle: 'Create, renew and monitor tenancy agreements and expiry dates.',
        headers: [
          'Lease #',
          'Unit',
          'Tenant',
          'Start',
          'End',
          'Rent',
          'Status'
        ],
        keys: [
          'leaseNumber',
          'unitNumber',
          'tenantName',
          'startDate',
          'endDate',
          'monthlyRent',
          'leaseStatus'
        ],
        fields: [
          ['leaseNumber', 'Lease number', 'text', true],
          ['unitId', 'Rental unit', 'select', true, 'units'],
          ['tenantId', 'Tenant', 'select', true, 'tenants'],
          ['startDate', 'Start date', 'date', true],
          ['endDate', 'End date', 'date', true],
          ['monthlyRent', 'Monthly rent (₹)', 'number', true],
          ['depositAmount', 'Security deposit (₹)', 'number', true],
          ['leaseStatus', 'Status', 'select', true,
            ['Active', 'Ended', 'Cancelled']
          ]
        ]
      },

      maintenance: {
        title: 'Maintenance queue',
        singular: 'Request',
        subtitle: 'Log issues, assign progress states and record resolution notes.',
        headers: [
          'Unit',
          'Tenant',
          'Date',
          'Issue',
          'Priority',
          'Status'
        ],
        keys: [
          'unitNumber',
          'tenantName',
          'requestDate',
          'issueCategory',
          'priority',
          'status'
        ],
        fields: [
          ['unitId', 'Unit', 'select', true, 'units'],
          ['tenantId', 'Reported by (optional)', 'select', false, 'tenants'],
          ['requestDate', 'Request date', 'date', true],
          ['issueCategory', 'Issue category', 'select', true,
            ['Plumbing', 'Electrical', 'Appliance', 'Structural', 'Cleaning', 'Other']
          ],
          ['description', 'Description', 'textarea', true],
          ['priority', 'Priority', 'select', true,
            ['Low', 'Medium', 'High']
          ],
          ['status', 'Status', 'select', true,
            ['Open', 'Assigned', 'In Progress', 'Resolved']
          ],
          ['resolutionNotes', 'Resolution notes', 'textarea', false]
        ]
      }
    };

    const c = cfg[this.kind];

    this.title = c.title;
    this.singular = c.singular;
    this.subtitle = c.subtitle;
    this.headers = c.headers;
    this.keys = c.keys;

    this.fields = c.fields.map((f: any) => ({
      key: f[0],
      label: f[1],
      type: f[2],
      required: f[3],

      options: Array.isArray(f[4])
        ? f[4].map((v: any) => ({
            value: v,
            label: v
          }))
        : [],

      source: f[4],
      full: f[2] === 'textarea',

      min: f[2] === 'number' ? 0 : undefined,

      step:
        f[0] === 'monthlyRent' || f[0] === 'depositAmount'
          ? '0.01'
          : 1
    }));
  }

  load() {
    this.api.properties().subscribe(x => this.properties = x);
    this.api.units().subscribe(x => this.units = x);
    this.api.tenants().subscribe(x => this.tenants = x);

    const call: any = {
      properties: this.api.properties(),
      units: this.api.units(),
      tenants: this.api.tenants(),
      leases: this.api.leases(),
      maintenance: this.api.requests()
    };

    call[this.kind].subscribe((x: any) => {
      this.rows = x;
      this.filter();

      this.fields.forEach(f => {
        if (f.source === 'properties') {
          f.options = this.properties.map(p => ({
            value: p.id,
            label: p.propertyName + ' · ' + p.city
          }));
        }

        if (f.source === 'units') {
          f.options = this.units.map(u => ({
            value: u.id,
            label: u.unitNumber + ' · ' + (u.propertyName || 'Unit')
          }));
        }

        if (f.source === 'tenants') {
          f.options = this.tenants.map(t => ({
            value: t.id,
            label: t.fullName
          }));
        }
      });
    });
  }

  filter() {
    const q = this.search.toLowerCase();

    this.filtered = this.rows.filter(r =>
      Object.values(r).some(v =>
        String(v ?? '').toLowerCase().includes(q)
      )
    );
  }

  display(r: any, k: string) {
    if (k === 'active') {
      return r[k] ? 'Yes' : 'No';
    }

    if (k === 'monthlyRent') {
      return '₹ ' + Number(r[k]).toLocaleString('en-IN');
    }

    return r[k] ?? '—';
  }

  openNew() {
    this.form = {};
    this.error = '';
    this.editing = false;
    this.showForm = true;
  }

  edit(r: any) {
    this.form = { ...r };

    if (this.kind === 'properties') {
      this.form.active = String(r.active);
    }

    this.error = '';
    this.editing = true;
    this.showForm = true;
  }

  close() {
    this.showForm = false;
    this.error = '';
  }

  save() {
    this.error = '';
    this.saving = true;

    const payload: any = { ...this.form };

    if (this.kind === 'properties') {
      payload.active = payload.active === 'false' ? false : true;
    }

    const fn: any = {
      properties: this.api.saveProperty.bind(this.api),
      units: this.api.saveUnit.bind(this.api),
      tenants: this.api.saveTenant.bind(this.api),
      leases: this.api.saveLease.bind(this.api),
      maintenance: this.api.saveRequest.bind(this.api)
    }[this.kind];

    fn(payload).subscribe({
      next: () => {
        this.saving = false;
        this.close();
        this.load();
        this.flash('Saved successfully.');
      },

      error: (e: any) => {
        this.saving = false;
        this.error =
          e.error?.error ||
          e.error?.message ||
          'Save failed. Check fields and backend connection.';
      }
    });
  }

  remove(r: any) {
    if (!confirm(`Delete this ${this.singular.toLowerCase()} record?`)) {
      return;
    }

    const fn: any = {
      properties: this.api.deleteProperty.bind(this.api),
      units: this.api.deleteUnit.bind(this.api),
      tenants: this.api.deleteTenant.bind(this.api),
      leases: this.api.deleteLease.bind(this.api),
      maintenance: this.api.deleteRequest.bind(this.api)
    }[this.kind];

    fn(r.id).subscribe({
      next: () => {
        this.load();
        this.flash('Record deleted.');
      },

      error: (e: any) => {
        alert(
          e.error?.error ||
          'Delete rejected. Historical records are protected.'
        );
      }
    });
  }

  flash(m: string) {
    this.toast = m;
    setTimeout(() => this.toast = '', 2600);
  }
}
    