import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { UserManagmentComponent } from '../../../shared/components/user-managment-component/user-managment-component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, RouterModule],
  templateUrl: './toolbar.html',
  styleUrls: ['./toolbar.scss']
})
export class Toolbar {
  constructor(private readonly dialog: MatDialog, private readonly auth: AuthService, private readonly router: Router) {} 
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
  openUserManagement() {
    const role = this.auth.getRole(); // 'admin' | 'user'
    const username = this.auth.getUsername();

    this.dialog.open(UserManagmentComponent, {
      width: '800px',
      height: '500px',
      panelClass: 'custom-user-dialog', // questa classe sarà sul container
      data: { role, username },
    });
  }
  goHome() {
    this.router.navigate(['/home']);
  }
}
