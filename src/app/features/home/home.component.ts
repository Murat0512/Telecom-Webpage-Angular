import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  title = 'Welcome to TelcoPrime';
  description = 'Your trusted telecommunications prime provider';
  
  services = [
    { icon: '📡', name: 'Broadband', description: 'Super-fast fiber optic internet' },
    { icon: '📱', name: 'Mobile', description: 'Reliable mobile connectivity' },
    { icon: '🔧', name: 'Installation', description: 'Professional setup service' }
  ];
}
