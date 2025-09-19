import { CommonModule } from '@angular/common';
import { Component, Output, EventEmitter, OnInit, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WishItem } from '../../../shared/models/wishitem';
import { EventService } from '../../../shared/services/EventService';

const filters = [
  (item: WishItem) => item,
  (item: WishItem) => !item.isComplete,
  (item: WishItem) => item.isComplete,
]

@Component({
  selector: 'wish-filter',
  imports: [CommonModule, FormsModule],
  templateUrl: './wish-filter.component.html',
  styleUrl: './wish-filter.component.css'
})
export class WishFilterComponent implements OnInit {
  @Input() filter : any;
  @Output() filterChange = new EventEmitter<any>()

  constructor(private eventService : EventService) {
    this.eventService = eventService;
  }

  ngOnInit(): void {
    this.updateFilter('0');
  }

  listFilter : any = '0';

  updateFilter = (filterValue : any) => {
    this.filter = filters[filterValue];    
    this.filterChange.emit(this.filter)
  }
}
