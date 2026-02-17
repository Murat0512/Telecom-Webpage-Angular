import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { ComponentComponent } from './app/core/component.component';

bootstrapApplication(ComponentComponent, appConfig)
  .catch((err) => console.error(err));
