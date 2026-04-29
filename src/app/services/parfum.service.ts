import { Injectable } from '@angular/core';
import { Parfum } from '../model/parfum.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class ParfumService {
  apiURL: string = 'http://localhost:8085/produits/api/all';

  parfums!: Parfum[];

  constructor(private http: HttpClient) {}

  listeParfum(): Observable<Parfum[]> {
    return this.http.get<Parfum[]>(this.apiURL);
  }
}
