import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  images = [
    { title: 'Network Infrastructure', desc: 'State-of-the-art network' },
    { title: 'Data Center', desc: 'Secure data facilities' },
    { title: 'Customer Support', desc: 'Expert team ready to help' },
    { title: 'Mobile Solutions', desc: 'Advanced mobile tech' },
    { title: 'Global Reach', desc: 'Worldwide coverage' },
    { title: 'Innovation Lab', desc: 'Cutting-edge research' }
  ];
}
