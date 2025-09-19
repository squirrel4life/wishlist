import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { WishItem } from '../../../shared/models/wishitem';
import { EventService } from '../../../shared/services/EventService';

@Component({
  selector: 'wish-list-item',
  imports: [CommonModule],
  templateUrl: './wish-list-item.component.html',
  styleUrl: './wish-list-item.component.css'
})
export class WishListItemComponent {
  @Input() wish! : WishItem;

  constructor(private eventService : EventService) {
    this.eventService = eventService;
  }

  get godDamnCss () {
    return {'strikeout text-muted' : this.wish.isComplete}
  }
  
  toggleFulfilled = () => {
    this.wish.isComplete = !this.wish.isComplete;
  }

  toggleRemovable = (removableValue : boolean) => {
    this.wish.canRemove = removableValue;
  }

  showRemoveButton = () => {
    this.toggleRemovable(true);
  }

  hideRemoveButton = () => {
    this.toggleRemovable(false);
  }
  
  removeWish = () => {
    this.eventService.emit("wywalone", this.wish);
  }
}
