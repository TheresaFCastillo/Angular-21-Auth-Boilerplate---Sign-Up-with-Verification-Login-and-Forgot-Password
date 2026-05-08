<div class="alert-container">
    <div *ngFor="let alert of alerts" class="alert alert-dismissible" [ngClass]="cssClasses(alert)" role="alert">
        <span [innerHTML]="alert.message"></span>
        <button type="button" class="btn-close" (click)="removeAlert(alert)"></button>
    </div>
</div>
