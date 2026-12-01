import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Drink } from './interface/Drinks.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DrinksService {
  private apiUrl = `${environment.apiUrl}/drinks`;
  constructor(private http: HttpClient) {}
//  Get a list of drinks
  getDrinks(category?: string, subcat?: string): Observable<Drink[]> {
    let params = new HttpParams();
    if (category) params = params.set('category', category);
    if (subcat)   params = params.set('subcat', subcat);

    // Make HTTP GET request with query parameters
    return this.http.get<Drink[]>(this.apiUrl, { params: params });
  }


// Get drinks by subcategory
getDrinksBySubcategory(subcat: string): Observable<Drink[]> {
  const params = new HttpParams().set('subcat', subcat);
  return this.http.get<Drink[]>(this.apiUrl, { params });
}
// Get drinks by category
  getDrinksByCategory(categoryName: string): Observable<Drink[]> {
    return this.http.get<Drink[]>(`${this.apiUrl}?category=${categoryName}`);
  }
// Get a single drink by ID
  getDrinkById(id: number): Observable<Drink> {
    return this.http.get<Drink>(`${this.apiUrl}/${id}`);
  }

    // Create a new drink
  createDrink(drink: any): Observable<any> {
    return this.http.post(this.apiUrl, drink);
  }

  // Update an existing drink
  updateDrink(id: number, drink: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, drink);
  }

  // Delete a drink
  deleteDrink(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  //Get the user's own drinks
  getMyDrinks(): Observable<Drink[]> {
  return this.http.get<Drink[]>(`${this.apiUrl}/my-drinks`);
}
}

