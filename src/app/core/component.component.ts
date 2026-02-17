import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { UserAccountComponent } from '../shared/components/user-account/user-account.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    CommonModule,
    UserAccountComponent,
  ],
  templateUrl: './component.component.html',
  styleUrl: './component.component.css',
})
export class ComponentComponent implements OnInit {
  title = 'TelcoPrime';
  isAuthenticated$: any;

  constructor(private authService: AuthService) {
    this.isAuthenticated$ = this.authService.isAuthenticated$;
  }

  ngOnInit() {
    // Check if user is still logged in on app initialization
    if (!this.authService.isLoggedIn()) {
      // Try to restore authentication from localStorage
      const token = localStorage.getItem('authToken');
      if (token) {
        // User was logged in, token is available
      }
    }
  }
}
