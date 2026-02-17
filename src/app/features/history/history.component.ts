import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-history',
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})
export class HistoryComponent {
  milestones = [
    { year: 2010, event: 'Company founded with a vision to revolutionize telecommunications' },
    { year: 2012, event: 'Launched nationwide mobile network' },
    { year: 2015, event: 'Expanded to international markets' },
    { year: 2018, event: 'Introduced 5G technology' },
    { year: 2021, event: 'Reached 1 million customers milestone' },
    { year: 2024, event: 'Became industry leader in customer satisfaction' }
  ];
}
