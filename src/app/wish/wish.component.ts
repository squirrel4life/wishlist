import { Component, OnInit } from '@angular/core';

import { WishItem } from '../../shared/models/wishitem';
import { EventService } from '../../shared/services/EventService';
import { WishService } from './wish.service';
import { AddWishFormComponent } from './add-wish-form/add-wish-form.component';
import { WishFilterComponent } from './wish-filter/wish-filter.component';
import { WishListComponent } from './wish-list/wish-list.component';

@Component({
  selector: 'app-wish',
  imports: [
    AddWishFormComponent,
    WishFilterComponent,
    WishListComponent
  ],
  templateUrl: './wish.component.html',
  styleUrl: './wish.component.css'
})
export class WishComponent implements OnInit {
  items: WishItem[] = [];
  title = 'my beautiful wishlist';
  filter: any;

  constructor(private eventService: EventService, private wishService: WishService) {
    eventService.listen("wpadka", this.wpadaj);
    eventService.listen("wywalone", this.wywal);
  }

  ngOnInit(): void {
    this.wishService.fetchWishes().subscribe({
      next: (data: any) => { this.items = data },
      error: (error: any) => alert('Ożeż! ' + error.message),
      complete: () => { console.info('kotastycznie') }
    }
    )
  }

  private wpadaj = (wish: WishItem) => {
    if (wish.wishText.startsWith('kmp')) {
      wish.wishText = wish.wishText.concat(' (to przez samotność)');
    }
    this.items.push(wish);
  }

  private wywal = (wish: WishItem) => {
    let index = this.items.indexOf(wish);
    this.items.splice(index, 1);
  }
}
