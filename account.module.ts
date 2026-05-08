<div class="text-center">
    <div *ngIf="verifying">
        <h4>Verifying your email...</h4>
        <div class="spinner-border text-primary"></div>
    </div>
    <div *ngIf="!verifying">
        <div class="alert alert-danger">
            Email verification failed. The token may be invalid or expired.
            <br />
            <a routerLink="/account/forgot-password">Click here to request a new verification email</a>
        </div>
    </div>
</div>
