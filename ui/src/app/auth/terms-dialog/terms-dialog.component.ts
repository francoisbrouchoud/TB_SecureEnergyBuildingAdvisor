import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-terms-dialog',
  standalone: true,
  imports: [],
  templateUrl: './terms-dialog.component.html',
  styleUrl: './terms-dialog.component.css'
})
export class TermsDialogComponent {
  constructor(public dialogRef: MatDialog) {}

  close(): void {
    this.dialogRef.closeAll();
  }

}
