<h3>{{isAddMode ? 'Add Account' : 'Edit Account'}}</h3>
<form [formGroup]="form" (ngSubmit)="onSubmit()">
    <div class="form-group mb-3">
        <label class="form-label">Title</label>
        <select formControlName="title" class="form-select" [ngClass]="{ 'is-invalid': submitted && f['title'].errors }">
            <option value="">Select...</option>
            <option value="Mr">Mr</option>
            <option value="Mrs">Mrs</option>
            <option value="Miss">Miss</option>
            <option value="Ms">Ms</option>
        </select>
        <div *ngIf="submitted && f['title'].errors" class="invalid-feedback">Title is required</div>
    </div>
    <div class="form-group mb-3">
        <label class="form-label">First Name</label>
        <input type="text" formControlName="firstName" class="form-control"
            [ngClass]="{ 'is-invalid': submitted && f['firstName'].errors }" />
        <div *ngIf="submitted && f['firstName'].errors" class="invalid-feedback">First Name is required</div>
    </div>
    <div class="form-group mb-3">
        <label class="form-label">Last Name</label>
        <input type="text" formControlName="lastName" class="form-control"
            [ngClass]="{ 'is-invalid': submitted && f['lastName'].errors }" />
        <div *ngIf="submitted && f['lastName'].errors" class="invalid-feedback">Last Name is required</div>
    </div>
    <div class="form-group mb-3">
        <label class="form-label">Email</label>
        <input type="email" formControlName="email" class="form-control"
            [ngClass]="{ 'is-invalid': submitted && f['email'].errors }" />
        <div *ngIf="submitted && f['email'].errors" class="invalid-feedback">
            <div *ngIf="f['email'].errors['required']">Email is required</div>
            <div *ngIf="f['email'].errors['email']">A valid email is required</div>
        </div>
    </div>
    <div class="form-group mb-3">
        <label class="form-label">Role</label>
        <select formControlName="role" class="form-select" [ngClass]="{ 'is-invalid': submitted && f['role'].errors }">
            <option value="">Select...</option>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
        </select>
        <div *ngIf="submitted && f['role'].errors" class="invalid-feedback">Role is required</div>
    </div>
    <div class="form-group mb-3">
        <label class="form-label">
            Password
            <span *ngIf="!isAddMode">(leave blank to keep current)</span>
        </label>
        <input type="password" formControlName="password" class="form-control"
            [ngClass]="{ 'is-invalid': submitted && f['password'].errors }" />
        <div *ngIf="submitted && f['password'].errors" class="invalid-feedback">
            <div *ngIf="f['password'].errors['required']">Password is required</div>
            <div *ngIf="f['password'].errors['minlength']">Password must be at least 6 characters</div>
        </div>
    </div>
    <div class="form-group mb-3">
        <label class="form-label">Confirm Password</label>
        <input type="password" formControlName="confirmPassword" class="form-control"
            [ngClass]="{ 'is-invalid': submitted && f['confirmPassword'].errors }" />
        <div *ngIf="submitted && f['confirmPassword'].errors" class="invalid-feedback">
            <div *ngIf="f['confirmPassword'].errors['required']">Confirm Password is required</div>
            <div *ngIf="f['confirmPassword'].errors['mustMatch']">Passwords must match</div>
        </div>
    </div>
    <div class="d-flex gap-2">
        <button [disabled]="loading" class="btn btn-primary">
            <span *ngIf="loading" class="spinner-border spinner-border-sm me-1"></span>
            {{isAddMode ? 'Add Account' : 'Save Changes'}}
        </button>
        <a routerLink="/admin/accounts" class="btn btn-secondary">Cancel</a>
    </div>
    <div *ngIf="error" class="alert alert-danger mt-3">{{error}}</div>
</form>
