import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WishItem } from '../../../shared/models/wishitem';
import { WishListItemComponent } from "../wish-list-item/wish-list-item.component";
import { EventService } from '../../../shared/services/EventService';

@Component({
  selector: 'wish-list',
  imports: [CommonModule, WishListItemComponent],
  templateUrl: './wish-list.component.html',
  styleUrl: './wish-list.component.css'
})
export class WishListComponent {
  @Input() wishes : WishItem[] = [];  
}