<div class="text-center">
    <h1 class="h4 text-gray-900 mb-2">Forgot Your Password?</h1>
    <p class="mb-4">Enter your email address and we'll send you a link to reset your password.</p>
</div>
<div *ngIf="!submitted">
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="form-group mb-3">
            <input type="email" formControlName="email" class="form-control"
                [ngClass]="{ 'is-invalid': f['email'].errors && f['email'].touched }" placeholder="Email Address" />
            <div *ngIf="f['email'].errors && f['email'].touched" class="invalid-feedback">
                <div *ngIf="f['email'].errors['required']">Email is required</div>
                <div *ngIf="f['email'].errors['email']">Email must be a valid email address</div>
            </div>
        </div>
        <button [disabled]="loading" class="btn btn-primary btn-block w-100">
            <span *ngIf="loading" class="spinner-border spinner-border-sm me-1"></span>
            Send Reset Link
        </button>
        <div *ngIf="error" class="alert alert-danger mt-3 mb-0">{{error}}</div>
    </form>
</div>
<div *ngIf="submitted" class="alert alert-success">
    Please check your email for password reset instructions.
</div>
<hr />
<div class="text-center">
    <a class="small" routerLink="/account/login">Back to Login</a>
</div>
