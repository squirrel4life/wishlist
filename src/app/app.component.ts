import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { WishModule } from './wish/wish.module';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule, 
    FormsModule,
    WishModule 
    ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'

})
export class AppComponent {
  
}