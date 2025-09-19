import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { WishListComponent } from './app/wish/wish-list/wish-list.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
