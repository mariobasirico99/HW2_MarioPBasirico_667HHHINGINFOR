import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RolesEnum } from '../../enum/user';
@Component({
  selector: 'app-user-managment-component',
  imports: [CommonModule, MatDialogModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  standalone: true,
  templateUrl: './user-managment-component.html',
  styleUrls: ['./user-managment-component.scss']
})
export class UserManagmentComponent {
  RolesEnum = RolesEnum; // Rende l'enum accessibile nel template
  newUsername = '';
  newPassword = '';
  hidePassword = true;
  constructor(@Inject(MAT_DIALOG_DATA) public data: { role: string, username: string }) {}

  save() {
    if (this.data.role === 'admin') {
      console.log('Crea utente:', this.newUsername, this.newPassword);
      alert(`Nuovo utente "${this.newUsername}" creato!`);
    } else {
      console.log('Cambio password per:', this.data.username, this.newPassword);
      alert(`Password modificata con successo!`);
    }
  }

  togglePassword() {
    this.hidePassword = !this.hidePassword;
  }
}
