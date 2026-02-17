import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  formData = { name: '', email: '', message: '' };
  
  submitForm() {
    if (this.formData.name && this.formData.email && this.formData.message) {
      alert('Thank you for contacting us!');
      this.formData = { name: '', email: '', message: '' };
    }
  }
}
