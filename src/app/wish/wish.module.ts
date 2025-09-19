import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { WishListComponent } from './wish-list/wish-list.component';
import { WishListItemComponent } from './wish-list-item/wish-list-item.component';
import { WishFilterComponent } from './wish-filter/wish-filter.component';
import { AddWishFormComponent } from './add-wish-form/add-wish-form.component';
import { WishComponent } from './wish.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    WishListComponent,
    WishListItemComponent,
    WishFilterComponent,
    AddWishFormComponent,
    FormsModule,
    WishComponent
  ],
  exports: [WishComponent]
})
export class WishModule{}
