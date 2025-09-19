import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WishItem } from '../../../shared/models/wishitem';
import { EventService } from '../../../shared/services/EventService';

@Component({
  selector: 'add-wish-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-wish-form.component.html',
  styleUrl: './add-wish-form.component.css'
})
export class AddWishFormComponent {
  //@Output() addNewWish = new EventEmitter<WishItem>();

  constructor(private eventService : EventService) {
    this.eventService = eventService;
  }

  bloodyInput = '';

  addWish = () => {
    if (this.bloodyInput.trim()) {
      //this.addNewWish.emit(new WishItem(this.bloodyInput));
      this.eventService.emit("wpadka", new WishItem(this.bloodyInput));
      this.bloodyInput = '';
    }
  }
}
