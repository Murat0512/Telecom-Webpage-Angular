import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  projects = [
    { title: '5G Rollout', status: 'In Progress', progress: 85 },
    { title: 'Cloud Infrastructure', status: 'Completed', progress: 100 },
    { title: 'AI Analytics Platform', status: 'In Progress', progress: 60 },
    { title: 'Customer Portal Redesign', status: 'Completed', progress: 100 },
    { title: 'IoT Integration', status: 'Planning', progress: 20 }
  ];
}
