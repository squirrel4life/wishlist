import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { WishItem } from '../../shared/models/wishitem';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishService {

  constructor(private http : HttpClient) { }

  private getDefaultOptions() : any {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
  }

  fetchWishes() {
    let options = this.getDefaultOptions();

    options.params = new HttpParams({
      fromObject: {
        format: 'json'
      }
    });

    return this.http.get('assets/wishes.json', options).pipe(catchError(this.handleError));
  }
  
  insertWishes(wish: WishItem) {
    let options = this.getDefaultOptions();
    
    options.headers.set('Authorization', 'FBI');
    this.http.post('assets/wishes.json', wish, options);
  }

  private handleError(error: HttpErrorResponse) {
    if(error.status === 0) {
      console.error('Your network is shitty!', error.error);
    }
    else {
      console.error('My bad!', error.error);
    }

    return throwError(() => new Error('No i dupa, nie udało się.'));
  }
}
