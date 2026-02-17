import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  formData = { 
    name: '', 
    email: '', 
    phone: '',
    plan: 'basic'
  };
  plans = ['basic', 'pro', 'enterprise'];
  
  submit() {
    if (this.formData.name && this.formData.email && this.formData.phone) {
      alert('Registration successful! Welcome to TelcoPrime.');
      this.formData = { name: '', email: '', phone: '', plan: 'basic' };
    }
  }
}
