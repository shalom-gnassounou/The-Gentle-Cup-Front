import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private apiUrl = `${environment.apiUrl}/api/favorites`;

  constructor(private http: HttpClient) {}

  // Ajouter un favori
  addFavorite(drinkId: number): Observable<any> {
    return this.http.post(this.apiUrl, { drinkId });
  }

  // Récupérer les favoris de l'utilisateur
  getFavorites(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Supprimer un favori
  removeFavorite(drinkId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${drinkId}`);
  }
}
